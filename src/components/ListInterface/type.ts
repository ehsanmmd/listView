export interface ListItemProps {
  id: number;
  title: string;
  subtitle: string;
  date: string;
  onEdit?: (id: number) => void;
  onDelete?: (id: number) => void;
}
