export type Course = 'Starters' | 'Main Course' | 'Dessert';

export const COURSES: Course[] = ['Starters', 'Main Course', 'Dessert'];

export const COURSE_EMOJI: Record<Course, string> = {
  Starters: '',
  'Main Course': '',
  Dessert: '',
};

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  course: Course;
  /** Price in South African Rand */
  price: number;
  imageUri?: string;
}

export type NewMenuItem = Omit<MenuItem, 'id'>;

export type RootStackParamList = {
  Home: undefined;
  /** 'All' shows every item regardless of course */
  Course: { course: Course | 'All' };
  AddItem: { course?: Course } | undefined;
  ItemView: { itemId: string };
};
