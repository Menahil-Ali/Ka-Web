import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface NDTMethodCardProps {
  title: string;
  description?: string;
  image: string;
  className?: string;
  imageClassName?: string;
  onClick?: () => void;
}

const NDTMethodCard: React.FC<NDTMethodCardProps> = ({
  title,
  description,
  image,
  className,
  imageClassName,
  onClick,
}) => {
  return (
    <Card 
      className={cn("overflow-hidden transition-all border hover:border-primary hover:shadow-md", 
        onClick && "cursor-pointer", 
        className
      )}
      onClick={onClick}
    >
      <div className={cn("overflow-hidden flex items-center justify-center", imageClassName)}>
        <img 
          src={image} 
          alt={title || "Client logo"} 
          className="w-full h-full object-contain transition-transform hover:scale-105 p-2"
          loading="lazy"
        />
      </div>
      {title && (
        <CardHeader className="text-center pb-2">
          <CardTitle className="text-xl uppercase tracking-wide">{title}</CardTitle>
        </CardHeader>
      )}
      {description && (
        <CardContent>
          <p className="text-muted-foreground text-sm">{description}</p>
        </CardContent>
      )}
    </Card>
  );
};

export default NDTMethodCard;
