import { BasicCredentialHandler } from 'typed-rest-client/Handlers';

export class EnergenieAuthenticationHandler extends BasicCredentialHandler {

  constructor(
    username: string,
    private readonly tokenAccessor: () => string) {
    super(username, '');
  }

  prepareRequest(options: any): void {
    this.password = this.tokenAccessor();

    if (this.password === '') {
      throw 'Ensure auth() is called before making requests';
    }

    super.prepareRequest(options);
  }
}