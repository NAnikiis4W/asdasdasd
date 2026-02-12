import React from 'react';
import { Star } from 'lucide-react';

type RatingSize = 'sm' | 'default';

interface RatingProps {
  rating: number;
  maxStars?: number;
  reviewCount?: number;
  size?: RatingSize;
  showValue?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

const sizeConfig: Record<RatingSize, { star: number; fontSize: string; gap: string; countSize: string }> = {
  sm: {
    star: 12,
    fontSize: '12px',
    gap: '2px',
    countSize: '11px',
  },
  default: {
    star: 16,
    fontSize: '14px',
    gap: '3px',
    countSize: '13px',
  },
};

const Rating: React.FC<RatingProps> = ({
  rating,
  maxStars = 5,
  reviewCount,
  size = 'default',
  showValue = true,
  className,
  style,
}) => {
  const config = sizeConfig[size];
  const clampedRating = Math.min(Math.max(rating, 0), maxStars);
  const fullStars = Math.floor(clampedRating);
  const hasHalfStar = clampedRating - fullStars >= 0.25 && clampedRating - fullStars < 0.75;
  const fillWidth = hasHalfStar ? 50 : clampedRating - fullStars >= 0.75 ? 100 : 0;

  const containerStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    ...style,
  };

  const starsContainerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: config.gap,
  };

  const ratingValueStyle: React.CSSProperties = {
    fontSize: config.fontSize,
    fontWeight: 700,
    color: '#FFFFFF',
    lineHeight: 1,
  };

  const reviewCountStyle: React.CSSProperties = {
    fontSize: config.countSize,
    color: 'rgba(255, 255, 255, 0.45)',
    lineHeight: 1,
  };

  const filledColor = '#FBBF24';
  const emptyColor = 'rgba(255, 255, 255, 0.15)';

  const renderStar = (index: number) => {
    const isFilled = index < fullStars;
    const isPartial = index === fullStars && (hasHalfStar || fillWidth === 100);

    if (isFilled) {
      return (
        <Star
          key={index}
          size={config.star}
          fill={filledColor}
          color={filledColor}
          strokeWidth={0}
        />
      );
    }

    if (isPartial) {
      return (
        <span
          key={index}
          style={{
            position: 'relative',
            display: 'inline-flex',
            width: config.star,
            height: config.star,
          }}
        >
          {/* Empty star base */}
          <Star
            size={config.star}
            fill={emptyColor}
            color={emptyColor}
            strokeWidth={0}
            style={{ position: 'absolute', top: 0, left: 0 }}
          />
          {/* Partial fill overlay */}
          <span
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: `${fillWidth}%`,
              height: '100%',
              overflow: 'hidden',
            }}
          >
            <Star
              size={config.star}
              fill={filledColor}
              color={filledColor}
              strokeWidth={0}
            />
          </span>
        </span>
      );
    }

    return (
      <Star
        key={index}
        size={config.star}
        fill={emptyColor}
        color={emptyColor}
        strokeWidth={0}
      />
    );
  };

  return (
    <span className={className} style={containerStyle}>
      <span style={starsContainerStyle}>
        {Array.from({ length: maxStars }, (_, i) => renderStar(i))}
      </span>
      {showValue && (
        <span style={ratingValueStyle}>{clampedRating.toFixed(1)}</span>
      )}
      {reviewCount !== undefined && (
        <span style={reviewCountStyle}>({reviewCount.toLocaleString()})</span>
      )}
    </span>
  );
};

export default Rating;
