import React, { useState } from 'react';
import { X, Sparkles, Check, ArrowRight } from 'lucide-react';

interface StyleQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookConsultationWithStyle: (styleName: string) => void;
}

const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: 'Which visual atmosphere resonates most with you?',
    options: [
      { label: 'Warm Minimalist', desc: 'Monolithic travertine, soft oak wood, microcement, warm light' },
      { label: 'Modern Luxury', desc: 'Sleek walnut paneling, Statuario marble, brass accents, smart lighting' },
      { label: 'Tropical Modern', desc: 'Open courtyards, local Kota stone, teak louvers, indoor foliage' },
      { label: 'Heritage Chic', desc: 'Sandstone arches, handcrafted copper, mirror inlay, rich textiles' },
    ],
  },
  {
    id: 2,
    question: 'How do you prefer natural light to interact with your space?',
    options: [
      { label: 'Soft Diffused Glow', desc: 'Linen sheers, concealed LED coves, indirect wall sconces' },
      { label: 'Dramatic Sunbeams', desc: 'Double-height glass facades, sky skylights, deep overhangs' },
      { label: 'Moody & Atmospheric', desc: 'Dark marble surfaces, dimmable Dali scenes, accent pin spots' },
    ],
  },
  {
    id: 3,
    question: 'What is your highest priority for spatial layout?',
    options: [
      { label: 'Serene Sanctuary', desc: 'Quiet private corners, concealed storage, zero visual noise' },
      { label: 'Executive Entertaining', desc: 'Expansive lounge seating, bar island, art display walls' },
      { label: 'Indoor-Outdoor Fluidity', desc: 'Seamless terrace transitions, open courtyard lounge' },
    ],
  },
];

export const StyleQuizModal: React.FC<StyleQuizModalProps> = ({
  isOpen,
  onClose,
  onBookConsultationWithStyle,
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [resultStyle, setResultStyle] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSelectOption = (questionId: number, optionLabel: string) => {
    const updated = { ...answers, [questionId]: optionLabel };
    setAnswers(updated);

    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      // Calculate result
      const styleMatch = updated[1] || 'Warm Minimalist';
      setResultStyle(styleMatch);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setAnswers({});
    setResultStyle(null);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#FAF8F5] text-[#1A1A1A] max-w-2xl w-full p-6 sm:p-10 relative border border-[#E8E2D5] shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-stone-500 hover:text-black transition-colors"
          aria-label="Close modal"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="inline-flex items-center space-x-2 text-[10px] font-sans uppercase tracking-[0.25em] text-[#C5A059] mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>SANCTUARY STYLE COMPASS</span>
        </div>

        {resultStyle ? (
          <div className="space-y-6 animate-fade-in py-4 text-center">
            <h3 className="font-serif text-3xl sm:text-4xl text-[#1A1A1A]">
              Your Architectural Archetype
            </h3>
            <div className="p-6 bg-white border border-[#E8E2D5] shadow-sm max-w-md mx-auto">
              <span className="text-xs uppercase tracking-widest text-[#C5A059] font-medium font-sans">
                Recommended Style Match
              </span>
              <p className="font-serif text-3xl text-[#1A1A1A] mt-2 font-normal">{resultStyle}</p>
            </div>
            <p className="font-sans text-stone-600 text-sm font-light max-w-lg mx-auto leading-relaxed">
              Your choices reflect an appreciation for serene proportions, intentional material choices, and understated luxury tailored around your daily living rituals.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button
                onClick={() => {
                  onClose();
                  onBookConsultationWithStyle(resultStyle);
                }}
                className="w-full sm:w-auto px-8 py-4 bg-[#1A1A1A] text-white text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#C5A059] transition-colors flex items-center justify-center space-x-2"
              >
                <span>Book Consultation for {resultStyle}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={handleReset}
                className="text-xs font-sans text-stone-500 hover:text-[#1A1A1A] underline tracking-widest uppercase"
              >
                Retake Quiz
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-[#E8E2D5] pb-4">
              <h3 className="font-serif text-2xl text-[#1A1A1A]">
                Question {currentStep + 1} of {QUIZ_QUESTIONS.length}
              </h3>
              <span className="text-xs font-mono text-[#C5A059]">
                0{currentStep + 1} / 0{QUIZ_QUESTIONS.length}
              </span>
            </div>

            <p className="font-sans text-base text-stone-800 font-medium">
              {QUIZ_QUESTIONS[currentStep].question}
            </p>

            <div className="space-y-3">
              {QUIZ_QUESTIONS[currentStep].options.map((opt) => {
                const isSelected = answers[QUIZ_QUESTIONS[currentStep].id] === opt.label;
                return (
                  <button
                    key={opt.label}
                    onClick={() => handleSelectOption(QUIZ_QUESTIONS[currentStep].id, opt.label)}
                    className={`w-full p-4 text-left border transition-all flex items-start justify-between ${
                      isSelected
                        ? 'bg-white border-[#C5A059] shadow-sm'
                        : 'bg-[#F5F2EC] border-[#E8E2D5] hover:bg-white'
                    }`}
                  >
                    <div>
                      <p className="font-serif text-lg text-[#1A1A1A]">{opt.label}</p>
                      <p className="text-xs font-sans text-stone-500 font-light mt-0.5">{opt.desc}</p>
                    </div>
                    {isSelected && <Check className="w-5 h-5 text-[#C5A059] mt-1" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
