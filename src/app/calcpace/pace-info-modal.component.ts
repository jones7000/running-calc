import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pace-info-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="modal-backdrop" (click)="onClose()">
      <div class="modal-content" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <h3>Vorhersage Laufzeiten</h3>
          <button class="close-button" (click)="onClose()" type="button">×</button>
        </div>
        <div class="modal-body">
          <table>
            <thead>
              <tr>
                <th>Distanz</th>
                <th>Zeit</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>5K</td>
                <td>{{ calculateTime(5) }}</td>
              </tr>
              <tr>
                <td>10K</td>
                <td>{{ calculateTime(10) }}</td>
              </tr>
              <tr>
                <td>Halbmarathon</td>
                <td>{{ calculateTime(21.0975) }}</td>
              </tr>
              <tr>
                <td>Marathon</td>
                <td>{{ calculateTime(42.195) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .modal-backdrop {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(0, 0, 0, 0.6);
      backdrop-filter: blur(4px);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 1000;
      padding: 16px;
      animation: fadeIn 0.2s ease;
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }

    @keyframes slideUp {
      from {
        transform: translateY(20px);
        opacity: 0;
      }
      to {
        transform: translateY(0);
        opacity: 1;
      }
    }

    .modal-content {
      background: white;
      padding: 28px;
      border-radius: 12px;
      min-width: 320px;
      max-width: 90%;
      max-width: min(500px, 90%);
      max-height: 90vh;
      overflow-y: auto;
      box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
      animation: slideUp 0.3s ease;
    }

    .modal-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 24px;
      padding-bottom: 16px;
      border-bottom: 2px solid var(--border-color);
    }

    .modal-header h3 {
      margin: 0;
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--text-primary);
    }

    .close-button {
      background: var(--background);
      border: none;
      font-size: 24px;
      cursor: pointer;
      padding: 4px 10px;
      border-radius: var(--radius-sm);
      color: var(--text-secondary);
      transition: var(--transition);
      line-height: 1;
      margin-left: 16px;
    }

    .close-button:hover {
      background: var(--border-color);
      color: var(--text-primary);
    }

    table {
      width: 100%;
      border-collapse: separate;
      border-spacing: 0;
    }

    th, td {
      padding: 14px 16px;
      text-align: left;
    }

    th {
      background-color: var(--background);
      font-weight: 700;
      font-size: 0.8125rem;
      text-transform: uppercase;
      letter-spacing: 0.025em;
      color: var(--text-secondary);
      border-bottom: 2px solid var(--border-color);
    }

    th:first-child {
      border-top-left-radius: var(--radius-md);
    }

    th:last-child {
      border-top-right-radius: var(--radius-md);
    }

    td {
      border-bottom: 1px solid var(--border-color);
      color: var(--text-primary);
      font-size: 0.9375rem;
    }

    tbody tr:last-child td {
      border-bottom: none;
    }

    tbody tr:last-child td:first-child {
      border-bottom-left-radius: var(--radius-md);
    }

    tbody tr:last-child td:last-child {
      border-bottom-right-radius: var(--radius-md);
    }

    tbody tr:hover {
      background-color: var(--primary-light);
    }

    tbody tr {
      transition: background-color 0.15s ease;
    }

    td:first-child {
      font-weight: 600;
      color: var(--primary-color);
    }

    @media (max-width: 640px) {
      .modal-content {
        padding: 20px;
        min-width: auto;
      }

      th, td {
        padding: 12px;
        font-size: 0.875rem;
      }
    }
  `]
})
export class PaceInfoModalComponent {
  @Input() paceInSeconds: number = 0;
  @Output() closeModal = new EventEmitter<void>();

  onClose() {
    this.closeModal.emit();
  }

  calculateTime(distance: number): string {
    const totalSeconds = this.paceInSeconds * distance;
    
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = Math.round(totalSeconds % 60);
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    } else {
      return `${minutes}:${seconds.toString().padStart(2, '0')}`;
    }
  }
} 