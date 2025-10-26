import { HttpContextToken } from '@angular/common/http';

export const HTTP_ERROR_SNACK_BAR_TOKEN = new HttpContextToken<string>(
  () => 'Something went wrong. Please try again.',
);
