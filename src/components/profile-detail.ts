import { css, html, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('profile-detail')
export class ProfileDetail extends LitElement {
  @property({ type: Number })
  aNumber: number = 5;

  render() {
    return html`
      <div class="container">
        <div>profile detail</div>
      </div>
    `;
  }

  static styles = css`
    .container {
      display: flex;
      color: red;
    }
  `;
}
