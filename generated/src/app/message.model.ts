export interface Message {
  id: number;
  username: string;
  content: string;
  timestamp: Date;
  isMe?: boolean;
}
