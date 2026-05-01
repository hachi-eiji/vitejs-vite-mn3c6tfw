import { css, html, LitElement } from 'lit';
import { customElement } from 'lit/decorators.js';

@customElement('about-page')
export class AboutPage extends LitElement {

  render() {
    return html`
      <div class="container">
        <div>about</div>
      </div>
    `;
  }

  static styles = css`
    .container {
      display: flex;
    }
  `;
}
