import Config from 'react-native-config';

export const ENV = Config.APP_ENV ?? 'local';

export const API_BASE_URL = Config.API_BASE_URL ?? '';

export const IS_PROD = ENV === 'production';
export const IS_STAGING = ENV === 'staging';
export const IS_LOCAL = ENV === 'local';
