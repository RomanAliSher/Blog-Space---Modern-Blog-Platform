 import conf from "../Conf/conf";
 import { Client, Account, ID } from "appwrite";
 export class Auth{
     client = new Client();
     account;
     constructor(){
        this.client.setEndpoint(conf.appwriteEndpoint).setProject(conf.appwriteProjectId);
        this.account = new Account(this.client);
     }
     async signUp({email,password,name}){
        try {
            const userAccount = await this.account.create(ID.unique(), email, password, name);
            console.log("Signup success:", userAccount);
            return userAccount ? await this.login({email,password}) : userAccount;
        } catch (error) {
            console.error("Signup error:", error);
            throw error;
        }
     }
  async login({ email, password }) {
  try {
    const session = await this.account.createEmailPasswordSession(email, password);
    console.log("Login success:", session);
    return session;
  } catch (error) {
    console.error("Login failed:", error);
    // Throw the error so it can be caught in the component
    throw error;
  }
}
    async logout(){
        try {
           return await this.account.deleteSessions();
        } catch (error) {
            console.error("Logout error:", error);
            throw error;
        }
    }
    async getCurrentUser() {
  try {
    const user = await this.account.get();
    return user;
  } catch (error) {
    console.error("getCurrentUser error: user not logged in");
    return null;
  }
}


 }
 const auth = new Auth();
 export default auth