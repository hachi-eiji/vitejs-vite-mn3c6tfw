import { css, html, LitElement } from 'lit';
import { customElement } from 'lit/decorators.js';
import '../components/profile-detail'

@customElement('profile-page')
export class ProfilePage extends LitElement{
  render(){
    return html`
      <div class="container">
          <div>profile</div>
          <profile-detail>
          </profile-detail>
      </div>
    `;
  }

  static styles = css`
      .container {
          display: flex;
      }
  `;
}
