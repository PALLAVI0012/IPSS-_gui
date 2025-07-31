import { Injectable } from '@angular/core';
import { Configuration } from './configuration.model';

@Injectable({ providedIn: 'root' })
export class ConfigurationService {
  private configurations: Configuration[] = [];

  getConfigurations(): Configuration[] {
    return [...this.configurations];
  }

  addConfiguration(config: Configuration): void {
    this.configurations.push(config);
  }

  updateConfiguration(updated: Configuration): void {
    const index = this.configurations.findIndex(c => c.id === updated.id);
    if (index !== -1) {
      this.configurations[index] = updated;
    }
  }

  deleteConfiguration(id: string): void {
    this.configurations = this.configurations.filter(c => c.id !== id);
  }
}
