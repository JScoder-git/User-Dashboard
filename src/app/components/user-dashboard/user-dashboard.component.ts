import {
  Component, OnInit, OnDestroy,
  ViewChild, ViewContainerRef, ComponentRef
} from '@angular/core';
import { Subscription } from 'rxjs';
import { User } from '../../models/user.model';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.css']
})
export class UserDashboardComponent implements OnInit, OnDestroy {

  users: User[] = [];
  showModal = false;
  private subscription!: Subscription;
  private chart: any;

  // Yahan lazy-loaded form inject hoga
  @ViewChild('formContainer', { read: ViewContainerRef }) formContainer!: ViewContainerRef;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    // Users subscribe karo - jab bhi change ho, table + chart update
    this.subscription = this.userService.users$.subscribe(users => {
      this.users = users;
      this.updateChart();
    });
    this.loadChart();
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
    this.chart?.destroy();
  }

  // Chart.js lazy load - dynamic import se sirf jab zaroorat ho tab load hoga
  async loadChart(): Promise<void> {
    const { Chart, ArcElement, PieController, Legend, Tooltip } = await import('chart.js');
    Chart.register(ArcElement, PieController, Legend, Tooltip);

    const canvas = document.getElementById('roleChart') as HTMLCanvasElement;
    if (!canvas) return;

    const counts = this.userService.getRoleCounts();

    this.chart = new Chart(canvas, {
      type: 'pie',
      data: {
        labels: ['Admin', 'Editor', 'Viewer'],
        datasets: [{
          data: [counts.admin, counts.editor, counts.viewer],
          backgroundColor: ['#1c4980', '#383838', '#5a9fd4'],
          borderColor: '#ffffff',
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { color: '#383838', font: { size: 14 } }
          }
        }
      }
    });
  }

  // Chart update karo naye data ke saath
  updateChart(): void {
    if (!this.chart) return;
    const counts = this.userService.getRoleCounts();
    this.chart.data.datasets[0].data = [counts.admin, counts.editor, counts.viewer];
    this.chart.update();
  }

  // Modal open + UserFormComponent lazy load
  async openModal(): Promise<void> {
    this.showModal = true;

    setTimeout(async () => {
      const { UserFormComponent } = await import('../../user-form/user-form.component');
      this.formContainer.clear();

      const ref: ComponentRef<any> = this.formContainer.createComponent(UserFormComponent);

      ref.instance.formSubmit.subscribe((user: User) => {
        this.userService.addUser(user);
        this.closeModal();
      });

      ref.instance.formClose.subscribe(() => this.closeModal());
    }, 0);
  }

  closeModal(): void {
    this.showModal = false;
    this.formContainer?.clear();
  }
}
