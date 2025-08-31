import { loadRemoteModule } from '@angular-architects/module-federation';
import { Routes } from '@angular/router';

export const routes: Routes = [
{
  path: 'remote1',
  loadChildren: () =>
    loadRemoteModule({
      type: 'module',
      remoteEntry: 'http://localhost:4201/remoteEntry.js',
      exposedModule: './RemoteEntryModule',
    }).then(m => m.RemoteEntryModule),
} ,

{
  path: 'remote2',
  loadChildren: () =>
    loadRemoteModule({
      type : 'module',
      remoteEntry: 'http://localhost:4202/remoteEntry.js',
      exposedModule: './routes',
    }).then(m => m.routes),
}
];