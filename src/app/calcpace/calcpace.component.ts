import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { PaceInfoModalComponent } from './pace-info-modal.component';

@Component({
  selector: 'app-calcpace',
  standalone: true,
  imports: [CommonModule, FormsModule, PaceInfoModalComponent],
  templateUrl: './calcpace.component.html',
  styleUrls: ['./calcpace.component.css'],
})
export class CalcpaceComponent {
  distance: number | null = null; // Eingabe für Distanz (in km)
  time: string = ''; // Eingabe für Zeit (im Format HH:MM:SS)
  pace: string = ''; // Eingabe für Pace (im Format MM:SS)
  showPaceInfo: boolean = false;

  timeError: string | null = null;
  paceError: string | null = null;

  formatTimeInput(event: any): void {
    const input = event.target;
    const cursorPosition = input.selectionStart;

    // Remove any non-digit characters from input
    let value = event.target.value.replace(/\D/g, '');

    // Strictly limit to 6 digits (HHMMSS)
    if (value.length > 6) {
      value = value.slice(0, 6);
    }

    let formattedValue = '';
    let newCursorPosition = cursorPosition;

    // Format based on length
    if (value.length === 0) {
      formattedValue = '';
    } else if (value.length <= 2) {
      // Just show digits: 1, 12
      formattedValue = value;
    } else if (value.length <= 4) {
      // Format as MM:SS: 12:3, 12:34
      formattedValue = value.slice(0, 2) + ':' + value.slice(2);
    } else {
      // Format as HH:MM:SS: 01:23:4, 01:23:45
      formattedValue = value.slice(0, 2) + ':' + value.slice(2, 4) + ':' + value.slice(4);
    }

    this.time = formattedValue;

    // Restore cursor position after formatting
    setTimeout(() => {
      if (formattedValue.length > cursorPosition) {
        input.setSelectionRange(newCursorPosition, newCursorPosition);
      }
    }, 0);

    this.validateTime();
  }

  formatPaceInput(event: any): void {
    const input = event.target;
    const cursorPosition = input.selectionStart;

    // Remove any non-digit characters from input
    let value = event.target.value.replace(/\D/g, '');

    // Strictly limit to 4 digits (MMSS)
    if (value.length > 4) {
      value = value.slice(0, 4);
    }

    let formattedValue = '';
    let newCursorPosition = cursorPosition;

    // Format as MM:SS
    if (value.length === 0) {
      formattedValue = '';
    } else if (value.length <= 2) {
      // Just show digits: 5, 05
      formattedValue = value;
    } else {
      // Format as MM:SS: 05:3, 05:30
      formattedValue = value.slice(0, 2) + ':' + value.slice(2);
    }

    this.pace = formattedValue;

    // Restore cursor position after formatting
    setTimeout(() => {
      if (formattedValue.length > cursorPosition) {
        input.setSelectionRange(newCursorPosition, newCursorPosition);
      }
    }, 0);

    this.validatePace();
  }

  calculate(): void {
    if (this.distance && this.time) {
      // Berechne Pace, wenn Distanz und Zeit vorhanden sind
      const totalSeconds = this.timeToSeconds(this.time, this.isTimeInHHMMSS(this.time));
      const paceSeconds = totalSeconds / this.distance;
      this.pace = this.secondsToTime(paceSeconds, false); // Always format pace as MM:SS
    } else if (this.distance && this.pace) {
      // Berechne Zeit, wenn Distanz und Pace vorhanden sind
      const paceSeconds = this.timeToSeconds(this.pace, false);
      const totalSeconds = paceSeconds * this.distance;
      this.time = this.secondsToTime(totalSeconds, true);
    } else if (this.time && this.pace) {
      // Berechne Distanz, wenn Zeit und Pace vorhanden sind
      const totalSeconds = this.timeToSeconds(this.time, true);
      const paceSeconds = this.timeToSeconds(this.pace, false);
      this.distance = totalSeconds / paceSeconds;
    }
  }
  
  private isTimeInHHMMSS(time: string): boolean {
    // Prüfen, ob die Zeit im Format HH:MM:SS vorliegt
    return time.split(':').length === 3;
  }
  
  private timeToSeconds(time: string, includeHours: boolean = false): number {
    const parts = time.split(':').map((part) => parseInt(part, 10));
    if (includeHours) {
      // Zeit im Format HH:MM:SS
      const [hours = 0, minutes = 0, seconds = 0] = parts;
      return hours * 3600 + minutes * 60 + seconds;
    } else {
      // Zeit im Format MM:SS
      const [minutes = 0, seconds = 0] = parts;
      return minutes * 60 + seconds;
    }
  }
  
  private secondsToTime(seconds: number, includeHours: boolean): string {
    if (includeHours) {
      // Zeit im Format HH:MM:SS
      const hours = Math.floor(seconds / 3600);
      const minutes = Math.floor((seconds % 3600) / 60);
      const remainingSeconds = Math.round(seconds % 60);
      return `${hours}:${minutes.toString().padStart(2, '0')}:${remainingSeconds
        .toString()
        .padStart(2, '0')}`;
    } else {
      // Zeit im Format MM:SS
      const minutes = Math.floor(seconds / 60);
      const remainingSeconds = Math.round(seconds % 60);
      return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    }
  }  

  reset(): void {
    // Setze alle Eingabefelder zurück
    this.distance = null;
    this.time = '';
    this.pace = '';
    this.timeError = null;
    this.paceError = null;
  }

  validatePace(): void {
    if (!this.pace || this.pace.length === 0) {
      this.paceError = null;
      return;
    }

    const paceRegex = /^\d{1,2}(:\d{0,2})?$/;
    const completePaceRegex = /^\d{2}:\d{2}$/;

    if (!paceRegex.test(this.pace)) {
      this.paceError = 'Ungültiges Format. Verwende MM:SS';
    } else if (this.pace.length > 0 && !completePaceRegex.test(this.pace)) {
      this.paceError = 'Gib Minuten und Sekunden ein (MM:SS)';
    } else {
      // Validate that seconds are valid (00-59)
      const parts = this.pace.split(':');
      if (parts.length === 2) {
        const seconds = parseInt(parts[1], 10);
        if (seconds > 59) {
          this.paceError = 'Sekunden müssen zwischen 00 und 59 liegen';
        } else {
          this.paceError = null;
        }
      } else {
        this.paceError = null;
      }
    }
  }

  validateTime(): void {
    if (!this.time || this.time.length === 0) {
      this.timeError = null;
      return;
    }

    const timeRegex = /^\d{1,2}(:\d{0,2})?(:\d{0,2})?$/;
    const completeTimeRegex = /^(\d{2}:\d{2}:\d{2}|\d{2}:\d{2})$/;

    if (!timeRegex.test(this.time)) {
      this.timeError = 'Ungültiges Format. Verwende MM:SS oder HH:MM:SS';
    } else if (this.time.length > 0 && !completeTimeRegex.test(this.time)) {
      this.timeError = 'Vervollständige die Eingabe (MM:SS oder HH:MM:SS)';
    } else {
      // Validate that minutes and seconds are valid
      const parts = this.time.split(':');
      let isValid = true;
      let errorMsg = '';

      if (parts.length === 2) {
        // MM:SS format
        const minutes = parseInt(parts[0], 10);
        const seconds = parseInt(parts[1], 10);
        if (seconds > 59) {
          isValid = false;
          errorMsg = 'Sekunden müssen zwischen 00 und 59 liegen';
        }
      } else if (parts.length === 3) {
        // HH:MM:SS format
        const hours = parseInt(parts[0], 10);
        const minutes = parseInt(parts[1], 10);
        const seconds = parseInt(parts[2], 10);
        if (minutes > 59) {
          isValid = false;
          errorMsg = 'Minuten müssen zwischen 00 und 59 liegen';
        } else if (seconds > 59) {
          isValid = false;
          errorMsg = 'Sekunden müssen zwischen 00 und 59 liegen';
        }
      }

      this.timeError = isValid ? null : errorMsg;
    }
  }

  isFormValid(): boolean {
    const timeValid = !this.timeError && this.time.trim() !== '';
    const paceValid = !this.paceError && this.pace.trim() !== '';

    return timeValid || paceValid;
  }

  togglePaceInfo() {
    if (this.pace && !this.paceError) {
      this.showPaceInfo = !this.showPaceInfo;
    }
  }

  getPaceInSeconds(): number {
    if (!this.pace) return 0;
    return this.timeToSeconds(this.pace, false);
  }

  closePaceInfo() {
    this.showPaceInfo = false;
  }
}
