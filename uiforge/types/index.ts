export interface User {
  id: string;
  email: string;
  username: string;
  displayName?: string;
  bio?: string;
  avatar?: string;
  emailVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Component {
  id: string;
  name: string;
  description?: string;
  authorId: string;
  author: Pick<User, 'id' | 'username' | 'displayName' | 'avatar'>;
  code: string;
  styles?: string;
  tags: string[];
  format: 'html' | 'react' | 'tailwind' | 'android-xml';
  thumbnail?: string;
  likes: number;
  forks: number;
  isPublic: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Icon {
  id: string;
  name: string;
  svg: string;
  authorId: string;
  author: Pick<User, 'id' | 'username' | 'displayName' | 'avatar'>;
  tags: string[];
  likes: number;
  forks: number;
  isPublic: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ExportConfig {
  format: 'html' | 'react' | 'tailwind' | 'android-xml';
  includeStyles: boolean;
  minify: boolean;
}

export interface EditorState {
  components: EditorComponent[];
  selectedId: string | null;
}

export interface EditorComponent {
  id: string;
  type: string;
  props: Record<string, unknown>;
  children?: EditorComponent[];
  styles: Record<string, string>;
}