//RestaurantDetailの型export type RestaurantMenu 
export type RestaurantMenu = {
  heading: string;
  paragraphs: string[];
  image?: string;
  imageCaption?: string;
};

export type RestaurantDetailData = {
  id: number;
  genreId: number;
  name: string;
  label: string;
  date?: string;
  image: string;
  description: string;
  intro?: string;
  tags?: string[];
  sections?: RestaurantMenu[];
  exteriorImage?: string;
  exteriorCaption?: string;
};