export class Pet {
  id?: number;
  name: string;
  breed: string;
  color: string;
  description: string;
  photo: string;
  type: string;
  createdAt: string;

  constructor(id: number, name: string, breed: string, color: string, description: string, photo: string, type: string, createdAt: string) {
    this.id = id;
    this.name = name;
    this.breed = breed;
    this.color = color;
    this.description = description;
    this.photo = photo;
    this.type = type;
    this.createdAt = createdAt;
  }
}
