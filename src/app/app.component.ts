import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <div class="relative min-h-screen bg-[#07111f] text-slate-100">
      <div class="pointer-events-none fixed inset-0 overflow-hidden">
        <div class="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl"></div>
        <div class="absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-cyan-600/10 blur-3xl"></div>
        <div class="absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl"></div>
      </div>
      <div class="relative">
        <router-outlet />
      </div>
    </div>
  `,
})
export class AppComponent {}