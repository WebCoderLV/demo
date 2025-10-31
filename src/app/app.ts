import { Component, signal, ChangeDetectorRef, inject } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // Non-reactive variable
  regularVariable = 0;

  // Reactive signal
  reactiveSignal = signal(0);

  cdr = inject(ChangeDetectorRef);

  // Update regular variable WITHOUT triggering change detection
  updateRegularVariableWithoutDetection() {
    // This will NOT update the UI because we're not triggering change detection
    setTimeout(() => {
      this.regularVariable = Math.floor(Math.random() * 1000);
      console.log('Regular variable updated to:', this.regularVariable, '(UI will NOT update)');
    }, 100);
  }

  // Update signal - this SHOULD trigger UI update automatically
  updateSignalAutomatically() {
    setTimeout(() => {
      this.reactiveSignal.update(() => Math.floor(Math.random() * 1000));
      console.log('Signal updated to:', this.reactiveSignal(), '(UI should update automatically)');
    }, 100);
  }

  // Manually trigger change detection to see current values
  manualChangeDetection() {
    this.cdr.detectChanges();
    console.log('Manual change detection triggered');
  }

  // Update both with manual change detection (both will update in UI)
  updateBothWithDetection() {
    this.regularVariable = Math.floor(Math.random() * 1000);
    this.reactiveSignal.update(() => Math.floor(Math.random() * 1000));
    this.cdr.detectChanges();
  }
}
