
export interface IUserCredentials{

  email:string;

  password:string;

}

export class User {

   private _email!: string;  
   private _Nom!: string;
   private _Prenom!: string;
   private _Telephone!: number;

   public get email(): string {
     return this._email;
   }

   public set email(value: string) {
     this._email = value;
   }

   public get Nom(): string {
     return this._Nom;
   }

   public set Nom(value: string) {
     this._Nom = value;
   }

   public get Prenom(): string {
     return this._Prenom;
   }

   public set Prenom(value: string) {
     this._Prenom = value;
   }

   public get Telephone(): number {
     return this._Telephone;
   }

   public set Telephone(value: number) {
     this._Telephone = value;
   }

  constructor(data?: any) {
    if (data) {
      this._email = data.email || '';
      this._Nom = data.Nom || '';
      this._Prenom = data.Prenom || '';
      this._Telephone = data.Telephone || 0;
    }
  }

}
