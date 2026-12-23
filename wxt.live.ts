import { defineConfig } from 'wxt';
import config from './wxt.config';

// Starting hot reload must never overwrite an installed offline copy.
export default defineConfig({ ...config, outDir: '.wxt-live' });
