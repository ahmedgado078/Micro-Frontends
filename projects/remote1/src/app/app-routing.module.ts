import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { routes } from './app.routes';

@NgModule({
  imports: [RouterModule.forRoot(routes)], // remote app entry point
  exports: [RouterModule],
})
export class AppRoutingModule {}
