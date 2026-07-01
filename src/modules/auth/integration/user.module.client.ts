export class UserModuleClient {
    constructor(private httpClient: any) {}
  
    async getUserByEmail(email: string) {
      return this.httpClient.get(`/users/email/${email}`);
    }
  
    async getUserById(id: string) {
      return this.httpClient.get(`/users/${id}`);
    }
  }