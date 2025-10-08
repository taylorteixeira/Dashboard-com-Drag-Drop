import React from 'react';
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  SortableContext,
  horizontalListSortingStrategy,
} from '@dnd-kit/sortable';
import { Card } from './Card';
import { Card as CardType } from '../types/card';

interface CarouselProps {
  cards: CardType[];
  onDeleteCard: (id: number) => void;
  onReorderCards: (cards: CardType[]) => void;
}

export const Carousel: React.FC<CarouselProps> = ({
  cards,
  onDeleteCard,
  onReorderCards,
}) => {
  const [activeId, setActiveId] = React.useState<number | null>(null);
  
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const carouselCards = cards.filter((card) => card.location === 'carousel');

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as number);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = carouselCards.findIndex((card) => card.id === active.id);
      const newIndex = carouselCards.findIndex((card) => card.id === over.id);

      if (oldIndex !== -1 && newIndex !== -1) {
        const reordered = [...carouselCards];
        const [movedCard] = reordered.splice(oldIndex, 1);
        reordered.splice(newIndex, 0, movedCard);

        const updatedCards = reordered.map((card, index) => ({
          ...card,
          position: index,
        }));

        const otherCards = cards.filter((card) => card.location !== 'carousel');
        onReorderCards([...otherCards, ...updatedCards]);
      }
    }

    setActiveId(null);
  };

  const handleDragCancel = () => {
    setActiveId(null);
  };

  const activeCard = activeId
    ? carouselCards.find((card) => card.id === activeId)
    : null;

  return (
    <div className="w-full bg-white border-t-2 border-gray-200 shadow-lg">
      <div className="px-4 py-3">
        <h2 className="text-lg font-semibold text-gray-800 mb-3">
          Carousel
        </h2>
        
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          onDragCancel={handleDragCancel}
        >
          <SortableContext
            items={carouselCards.map((card) => card.id)}
            strategy={horizontalListSortingStrategy}
          >
            <div className="flex gap-4 overflow-x-auto pb-2">
              {carouselCards.map((card) => (
                <div key={card.id} className="flex-shrink-0 w-64">
                  <Card card={card} onDelete={onDeleteCard} />
                </div>
              ))}
            </div>
          </SortableContext>

          <DragOverlay>
            {activeCard ? (
              <div className="w-64">
                <Card card={activeCard} onDelete={() => {}} />
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>

        {carouselCards.length === 0 && (
          <div className="text-center py-8 text-gray-400">
            <p className="text-sm">Arraste cards aqui para o carousel</p>
          </div>
        )}
      </div>
    </div>
  );
};
