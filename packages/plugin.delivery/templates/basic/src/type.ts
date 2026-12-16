// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export interface ClothesItem {
  description: string;
  name: string;
}
type Mood = 'happy' | 'sad' | 'anger' | 'fear' | 'surprise' | 'disgust';

export interface ResponseData {
  clothes: ClothesItem[];
  mood: Mood;
  today: number;
}

export interface RequestData {
  gender: 'man' | 'woman';
  mood: Mood;
}

