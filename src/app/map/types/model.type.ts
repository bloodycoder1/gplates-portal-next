
export interface Model {
  description: string;
  Rotations: string;
  Layers: Record<string, string>;
}

export interface ModelList {
  [modelName: string]: Model;
}

export interface ModelInfoProps {
  modelName: string;
  modelList: ModelList;
}
export interface ModelSelectProps {
  modelName: string;
  modelChangeHandler: (newModelName: string) => void;
}