import { Injectable } from '@angular/core';
import { MatSnackBar, MatSnackBarConfig } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  constructor(protected readonly snackBar: MatSnackBar) {}

  showMessage(message: string, action: string = 'Cerrar', config: MatSnackBarConfig = {}): void {
    const defaultConfig: MatSnackBarConfig = {
      duration: 4000,
      verticalPosition: 'top',
      horizontalPosition: 'center',
      ...config,
    };
    this.snackBar.open(message, action, defaultConfig);
  }

  showError(message: string, action: string = 'Cerrar', config: MatSnackBarConfig = {}): void {
    const errorConfig: MatSnackBarConfig = {
      panelClass: ['error-snackbar'],
      ...config,
    };
    this.showMessage(message, action, errorConfig);
  }

  showSuccess(message: string, action: string = 'Cerrar', config: MatSnackBarConfig = {}): void {
    const successConfig: MatSnackBarConfig = {
      panelClass: ['success-snackbar'],
      ...config,
    };
    this.showMessage(message, action, successConfig);
  }

  showCustom(message: string, action: string = 'Cerrar', config: MatSnackBarConfig = {}): void {
    this.showMessage(message, action, config);
  }
}
