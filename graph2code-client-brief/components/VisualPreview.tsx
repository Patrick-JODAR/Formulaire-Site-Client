import React, { useState, useEffect } from 'react';
import { ProjectData, StepId } from '../types';
import { generateUIInspiration } from '../services/gemini';
import { Wand2, Loader2, Image as ImageIcon } from 'lucide-react';

interface VisualPreviewProps {
  stepId: StepId;
  data: ProjectData;
}

export const VisualPreview: React.FC<VisualPreviewProps> = ({ stepId, data }) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [generatedForStep, setGeneratedForStep] = useState<StepId | null>(null);

  // Clear image when step changes, unless we want to persist specific step images
  useEffect(() => {
    if (stepId !== generatedForStep) {
      setImageUrl(null);
    }
  }, [stepId, generatedForStep]);

  const handleGenerate = async () => {
    if (!process.env.API_KEY) {
      alert("Clé API manquante. Impossible de générer l'image.");
      return;
    }

    setLoading(true);
    const result = await generateUIInspiration(getSectionName(stepId), data);
    setLoading(false);
    
    if (result) {
      setImageUrl(result);
      setGeneratedForStep(stepId);
    } else {
      alert("La génération a échoué. Veuillez réessayer.");
    }
  };

  const getSectionName = (id: StepId) => {
    switch (id) {
      case 'onboarding': return 'Moodboard général';
      case 'hero': return 'Hero Section / En-tête';
      case 'about': return 'Section À propos';
      case 'services': return 'Grille de services';
      case 'socialProof': return 'Section Témoignages';
      case 'contact': return 'Section Contact et Footer';
      default: return 'Site web complet';
    }
  };

  // If we are on the review step, show a summary image or nothing
  if (stepId === 'review') return null;

  return (
    <div className="h-full flex flex-col bg-gray-50 border-l border-gray-200 p-6">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">
          Inspiration Visuelle
        </h3>
        <p className="text-gray-600 text-sm">
          Aide visuelle pour la section : <span className="font-medium text-gray-900">{getSectionName(stepId)}</span>
        </p>
      </div>

      <div className="flex-grow flex flex-col items-center justify-center bg-white border-2 border-dashed border-gray-300 rounded-xl overflow-hidden relative min-h-[300px]">
        {loading ? (
          <div className="flex flex-col items-center text-blue-600 animate-pulse">
            <Loader2 size={48} className="animate-spin mb-4" />
            <span className="text-sm font-medium">L'IA dessine votre section...</span>
          </div>
        ) : imageUrl ? (
          <img 
            src={imageUrl} 
            alt="AI Generated UI" 
            className="w-full h-full object-contain"
          />
        ) : (
          <div className="text-center p-6">
            <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-500">
              <ImageIcon size={32} />
            </div>
            <p className="text-gray-500 text-sm mb-6 max-w-xs mx-auto">
              Visualisez à quoi pourrait ressembler cette section selon votre secteur d'activité ({data.industry || '...'}).
            </p>
            <button
              onClick={handleGenerate}
              disabled={!data.industry}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors
                ${!data.industry 
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm'
                }`}
            >
              <Wand2 size={16} />
              Générer un exemple
            </button>
            {!data.industry && (
              <p className="text-xs text-red-400 mt-2">
                Remplissez d'abord votre activité à l'étape 1.
              </p>
            )}
          </div>
        )}
      </div>
      
      <div className="mt-4 text-xs text-gray-400 text-center">
        Généré par Google Gemini ("Banana"). Image à titre indicatif pour l'inspiration UI/UX.
      </div>
    </div>
  );
};
