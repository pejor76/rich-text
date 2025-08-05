import { Injectable } from '@angular/core';
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

@Injectable({
  providedIn: 'root',
})
export class ValidatorsService {
  protected readonly EMAIL_PATTERN =
    /^[a-zA-Z0-9.-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  protected readonly PHONE_PATTERN =
    /^\+?(\d{1,3})?[-. ]?(\(?\d{1,4}\)?)[-. ]?\d{1,4}[-. ]?\d{1,4}[-. ]?\d{1,9}$/;
  protected readonly URL_PATTERN =
    /^(https?:\/\/)?([a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+)(:[0-9]{1,5})?(\/[a-zA-Z0-9\-._~:\/?#[\]@!$&'()*+,;%=]*)?$/;
  protected readonly XSS_PATTERN =
    /<script[\s\S]*?>[\s\S]*?<\/script>|<.*?on\w+\s*=.*?>|javascript:|data:/i;
  protected readonly NUMBER_PATTERN = /^[0-9]+$/;
  protected readonly LAT_PATTERN =
    /^[-+]?([1-8]?\d(\.\d{1,20})?|90(\.0{1,20})?)$/;
  protected readonly LNG_PATTERN =
    /^[-+]?((1[0-7]\d|0?\d{1,2})(\.\d{1,20})?|180(\.0{1,20})?)$/;
  protected readonly PRICE_PATTERN = /^\d+(?:[.,]\d{1,2})?$/;
  protected readonly POSTAL_CODE_PATTERN = /^(0[1-9]|[1-4][0-9]|5[0-2])\d{3}$/;

  protected readonly COVER_IMAGE_MAX_SIZE = 15 * 1024 * 1024; // 15MB
  protected readonly IMAGE_MAX_SIZE = 15 * 1024 * 1024; // 15MB
  protected readonly SVG_MAX_SIZE = 5 * 1024 * 1024; // 5MB
  protected readonly IMAGE_MIME_TYPES = [
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif',
    'image/avif',
  ];

  protected readonly VIDEO_MAX_SIZE = 50 * 1024 * 1024; // 50MB
  protected readonly VIDEO_MIME_TYPES = [
    'video/mp4',
    'video/webm',
    'video/ogg',
    'video/avi',
    'video/mpeg',
    'video/quicktime',
  ];

  email(): (control: AbstractControl) => ValidationErrors | null {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = this.sanitize(control.value);

      return value === '' || this.EMAIL_PATTERN.test(value)
        ? null
        : { invalidEmail: true };
    };
  }

  phone(): (control: AbstractControl) => ValidationErrors | null {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = this.sanitize(control.value);
      return value === '' || this.PHONE_PATTERN.test(value)
        ? null
        : { invalidPhone: true };
    };
  }

  url(): (control: AbstractControl) => ValidationErrors | null {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = this.sanitize(control.value);

      return value === '' || this.URL_PATTERN.test(value)
        ? null
        : { invalidUrl: true };
    };
  }

  sanitizeHtmlToText(html: string): string {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    return doc.body.textContent?.trim() || '';
  }


  xss(): (control: AbstractControl) => ValidationErrors | null {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = this.sanitize(control.value);
      return this.XSS_PATTERN.test(value) ? { invalidXSS: true } : null;
    };
  }

  richText(): (control: AbstractControl) => ValidationErrors | null {
    return (control: AbstractControl): ValidationErrors | null => {
      const text = this.sanitizeHtmlToText(control.value);
      const value = this.sanitize(text);
      return this.XSS_PATTERN.test(value) ? { invalidXSS: true } : null;
    };
  }

  number(): (control: AbstractControl) => ValidationErrors | null {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = this.sanitize(control.value);
      return value === '' || this.NUMBER_PATTERN.test(value)
        ? null
        : { invalidNumber: true };
    };
  }

  lat(): (control: AbstractControl) => ValidationErrors | null {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = this.sanitize(control.value);
      return value === '' || this.LAT_PATTERN.test(value)
        ? null
        : { invalidLat: true };
    };
  }

  lng(): (control: AbstractControl) => ValidationErrors | null {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = this.sanitize(control.value);
      return value === '' || this.LNG_PATTERN.test(value)
        ? null
        : { invalidLng: true };
    };
  }

  price(): (abstractControl: AbstractControl) => ValidationErrors | null {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = this.sanitize(control.value);
      return value === '' || this.PRICE_PATTERN.test(value)
        ? null
        : { invalidPrice: true };
    };
  }

  postalCode(): (abstractControl: AbstractControl) => ValidationErrors | null {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = this.sanitize(control.value);
      return value === '' || this.POSTAL_CODE_PATTERN.test(value)
        ? null
        : { invalidPostalCode: true };
    };
  }
  svg(file: File): boolean {
    if (!file) return false;

    const isValidSize = file.size <= this.SVG_MAX_SIZE;
    const isValidType = file.type === 'image/svg+xml';

    return isValidSize && isValidType ? true : false;
  }

  coverImage(file: File): boolean {
    if (!file) return false;

    const isValidSize = file.size <= this.COVER_IMAGE_MAX_SIZE;
    const isValidType = this.IMAGE_MIME_TYPES.includes(file.type);

    return isValidSize && isValidType ? true : false;
  }

  image(file: File): boolean {
    if (!file) return false;

    const isValidSize = file.size <= this.IMAGE_MAX_SIZE;
    const isValidType = this.IMAGE_MIME_TYPES.includes(file.type);

    return isValidSize && isValidType ? true : false;
  }
  video(file: File): boolean {
    if (!file) return false;

    const isValidSize = file.size <= this.VIDEO_MAX_SIZE;
    const isValidType = this.VIDEO_MIME_TYPES.includes(file.type);

    return isValidSize && isValidType ? true : false;
  }

  private sanitize(value: any): string {
    return typeof value === 'string' ? value.trim() : '';
  }

  validateKML(control: AbstractControl): { [key: string]: any } | null {
    const file = control.value;

    if (file instanceof File) {
      const fileExtension = file.name.substring(file.name.lastIndexOf('.'));

      if (file instanceof File) {
        const allowedTypes = ['.kml']; // Agrega los tipos de imagen permitidos

        if (!allowedTypes.includes(fileExtension.toLowerCase())) {
          return { invalidType: true };
        }
      }
    }

    return null;
  }

  validatePDF(control: AbstractControl): { [key: string]: any } | null {
    const file = control.value;

    if (file instanceof File) {
      const fileExtension = file.name.substring(file.name.lastIndexOf('.'));

      if (file instanceof File) {
        const allowedTypes = ['.pdf']; // Agrega los tipos de imagen permitidos

        if (!allowedTypes.includes(fileExtension.toLowerCase())) {
          return { invalidType: true };
        }
      }
    }

    return null;
  }

  requireCoverImageValidator(): ValidatorFn {
    return (group: AbstractControl): ValidationErrors | null => {
      const url = group.get('url');
      const file = group.get('file');

      if (!url?.value && !file?.value) {
        return { requiredCoverImage: true };
      }

      return null;
    };
  }

  requireIconMapValidator(): ValidatorFn {
    return (group: AbstractControl): ValidationErrors | null => {
      const url = group.get('url');
      const file = group.get('file');

      if (!url?.value && !file?.value) {
        return { requiredIconMap: true };
      }

      return null;
    };
  }

  passwordMatchValidator(): ValidatorFn {
    return (formGroup: AbstractControl): ValidationErrors | null => {
      const password = formGroup.get('password')?.value;
      const confirmPassword = formGroup.get('password_confirmation');

      if (password && confirmPassword && password !== confirmPassword.value) {
        confirmPassword.setErrors({ passwordsDoNotMatch: true });
        return { passwordsDoNotMatch: true };
      }

      if (confirmPassword?.hasError('passwordsDoNotMatch')) {
        confirmPassword.updateValueAndValidity({
          onlySelf: true,
          emitEvent: false,
        });
      }

      return null;
    };
  }
}
