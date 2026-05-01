import { css, html, LitElement } from 'lit';
import { customElement } from 'lit/decorators.js';
import { Router } from '@lit-labs/router';
import { routes } from './routes.ts';

@customElement('app-main')
export class AppMain extends LitElement {
  private _routes = new Router(this, routes());

  render() {
    return html`
      <div class="container">
        <a href="/profile">profile</a>
        <a href="/about">about</a>
      </div>
      <div>${this._routes.outlet()}</div>
    `;
  }

  static styles = css`
    .container {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
  `;
}
