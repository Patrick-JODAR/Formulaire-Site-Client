import React, { useState } from 'react';
import { ProjectData, INITIAL_DATA, StepId } from './types';
import { StepIndicator } from './components/StepIndicator';
import { VisualPreview } from './components/VisualPreview';
import { ArrowLeft, ArrowRight, Save, FileJson, CheckCircle, Send, Loader2 } from 'lucide-react';

const STEPS: { id: StepId; title: string; description: string }[] = [
  { id: 'onboarding', title: 'Départ', description: 'Informations générales' },
  { id: 'hero', title: 'En-tête', description: 'La première impression' },
  { id: 'about', title: 'À Propos', description: 'Votre histoire' },
  { id: 'services', title: 'Offres', description: 'Vos services clés' },
  { id: 'socialProof', title: 'Confiance', description: 'Témoignages & Preuves' },
  { id: 'contact', title: 'Contact', description: 'Coordonnées' },
  { id: 'review', title: 'Terminé', description: 'Synthèse et Export' },
];

export default function App() {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [data, setData] = useState<ProjectData>(INITIAL_DATA);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const currentStep = STEPS[currentStepIndex];
  const isFirstStep = currentStepIndex === 0;
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const isLastStep = currentStepIndex === STEPS.length - 1;

  const handleNext = () => {
    if (currentStepIndex < STEPS.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
      window.scrollTo(0, 0);
    }
  };

  const handleBack = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
      window.scrollTo(0, 0);
    }
  };

  const updateSection = (section: keyof ProjectData['sections'], field: string, value: string) => {
    setData(prev => ({
      ...prev,
      sections: {
        ...prev.sections,
        [section]: {
          ...prev.sections[section],
          [field]: value
        }
      }
    }));
  };

  const updateRoot = (field: keyof ProjectData, value: string) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  const sendToGraph2Code = async () => {
    setIsSubmitting(true);
    try {
      const response = await fetch("https://formsubmit.co/ajax/graph2code@gmail.com", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          _subject: `Nouveau Brief Site Web - ${data.clientName}`,
          _template: "table",
          // Champs lisibles dans l'email
          Client: data.clientName,
          Activite: data.industry,
          Email_Contact: data.sections.contact.email,
          Telephone: data.sections.contact.phone,
          // La donnée structurée complète pour le développeur
          DONNEES_STRUCTUREES_JSON: JSON.stringify(data, null, 2)
        })
      });
      
      if (response.ok) {
        setIsSent(true);
      } else {
        alert("Le service d'envoi n'a pas répondu correctement. Veuillez utiliser la sauvegarde manuelle.");
      }
    } catch (error) {
      console.error("Erreur d'envoi", error);
      alert("Une erreur est survenue. Veuillez utiliser la sauvegarde manuelle JSON.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const downloadJSON = () => {
    const fileName = `client-brief-${data.clientName || 'projet'}.json`;
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const href = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = href;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const downloadTextSummary = () => {
    const text = `
    RÉSUMÉ DU PROJET WEB - ${data.clientName}
    ----------------------------------------
    Activité: ${data.industry}
    Audience: ${data.audience}
    Style: ${data.stylePreference}

    1. SECTION HERO
    Titre: ${data.sections.hero.headline}
    Sous-titre: ${data.sections.hero.subheadline}
    Bouton: ${data.sections.hero.ctaText}

    2. À PROPOS
    Titre: ${data.sections.about.title}
    Description: ${data.sections.about.description}
    Valeurs: ${data.sections.about.values}

    3. SERVICES
    - ${data.sections.services.service1}
    - ${data.sections.services.service2}
    - ${data.sections.services.service3}

    4. PREUVE SOCIALE
    Témoignage: "${data.sections.socialProof.reviewText}"
    Auteur: ${data.sections.socialProof.reviewAuthor}

    5. CONTACT
    Email: ${data.sections.contact.email}
    Tél: ${data.sections.contact.phone}
    Adresse: ${data.sections.contact.address}
    `;

    const blob = new Blob([text], { type: 'text/plain' });
    const href = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = href;
    link.download = `resume-client-${data.clientName || 'projet'}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const renderFormStep = () => {
    switch (currentStep.id) {
      case 'onboarding':
        return (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nom de votre entreprise / projet</label>
              <input 
                type="text" 
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Ex: Boulangerie Délices"
                value={data.clientName}
                onChange={(e) => updateRoot('clientName', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Votre secteur d'activité</label>
              <input 
                type="text" 
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Ex: Artisanat, Avocat, Tech Startup..."
                value={data.industry}
                onChange={(e) => updateRoot('industry', e.target.value)}
              />
              <p className="text-xs text-gray-500 mt-1">Sert à générer les exemples visuels.</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Public cible (Audience)</label>
              <textarea 
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Qui sont vos clients idéaux ?"
                rows={3}
                value={data.audience}
                onChange={(e) => updateRoot('audience', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Style Préféré</label>
              <select 
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={data.stylePreference}
                onChange={(e) => updateRoot('stylePreference', e.target.value)}
              >
                <option>Moderne et Minimaliste</option>
                <option>Corporatif et Sérieux</option>
                <option>Créatif et Coloré</option>
                <option>Luxe et Élégant</option>
                <option>Rustique et Authentique</option>
              </select>
            </div>
          </div>
        );
      case 'hero':
        return (
          <div className="space-y-6 animate-fadeIn">
            <p className="bg-blue-50 text-blue-800 p-4 rounded-lg text-sm mb-6">
              La section "Hero" est le haut de votre page d'accueil. C'est la première chose que voient vos visiteurs. Elle doit être percutante.
            </p>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Gros Titre (H1)</label>
              <input 
                type="text" 
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-bold text-lg"
                placeholder="Ex: Les meilleures baguettes de Paris"
                value={data.sections.hero.headline}
                onChange={(e) => updateSection('hero', 'headline', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sous-titre / Accroche</label>
              <textarea 
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Ex: Tradition artisanale depuis 1998. Découvrez nos produits frais chaque matin."
                rows={3}
                value={data.sections.hero.subheadline}
                onChange={(e) => updateSection('hero', 'subheadline', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Texte du bouton d'action (CTA)</label>
              <input 
                type="text" 
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Ex: Commander en ligne / Nous contacter"
                value={data.sections.hero.ctaText}
                onChange={(e) => updateSection('hero', 'ctaText', e.target.value)}
              />
            </div>
          </div>
        );
      case 'about':
        return (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Titre de la section</label>
              <input 
                type="text" 
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={data.sections.about.title}
                onChange={(e) => updateSection('about', 'title', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Votre histoire / Présentation</label>
              <textarea 
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Racontez brièvement qui vous êtes..."
                rows={6}
                value={data.sections.about.description}
                onChange={(e) => updateSection('about', 'description', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Vos valeurs clés (optionnel)</label>
              <input 
                type="text" 
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Ex: Qualité, Proximité, Écologie"
                value={data.sections.about.values}
                onChange={(e) => updateSection('about', 'values', e.target.value)}
              />
            </div>
          </div>
        );
      case 'services':
        return (
          <div className="space-y-6 animate-fadeIn">
            <p className="text-sm text-gray-600 mb-4">Listez vos 3 principaux services ou produits phares.</p>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Service Principal 1</label>
              <input 
                type="text" 
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Titre et courte description"
                value={data.sections.services.service1}
                onChange={(e) => updateSection('services', 'service1', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Service Principal 2</label>
              <input 
                type="text" 
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Titre et courte description"
                value={data.sections.services.service2}
                onChange={(e) => updateSection('services', 'service2', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Service Principal 3</label>
              <input 
                type="text" 
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Titre et courte description"
                value={data.sections.services.service3}
                onChange={(e) => updateSection('services', 'service3', e.target.value)}
              />
            </div>
          </div>
        );
      case 'socialProof':
        return (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Un avis client représentatif</label>
              <textarea 
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 italic"
                placeholder='"Service incroyable, je recommande vivement !"'
                rows={3}
                value={data.sections.socialProof.reviewText}
                onChange={(e) => updateSection('socialProof', 'reviewText', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nom du client / Auteur</label>
              <input 
                type="text" 
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Jean Dupont, PDG de..."
                value={data.sections.socialProof.reviewAuthor}
                onChange={(e) => updateSection('socialProof', 'reviewAuthor', e.target.value)}
              />
            </div>
          </div>
        );
      case 'contact':
        return (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email public</label>
              <input 
                type="email" 
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={data.sections.contact.email}
                onChange={(e) => updateSection('contact', 'email', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
              <input 
                type="text" 
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={data.sections.contact.phone}
                onChange={(e) => updateSection('contact', 'phone', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Adresse physique (si applicable)</label>
              <input 
                type="text" 
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={data.sections.contact.address}
                onChange={(e) => updateSection('contact', 'address', e.target.value)}
              />
            </div>
          </div>
        );
      case 'review':
        return (
          <div className="space-y-8 animate-fadeIn text-center">
            <div className={`rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4 transition-colors duration-500 ${isSent ? 'bg-green-100 text-green-600' : 'bg-blue-50 text-blue-600'}`}>
               {isSent ? <CheckCircle size={40} /> : <Send size={32} />}
            </div>
            
            <h2 className="text-2xl font-bold text-gray-800">
              {isSent ? "Bien reçu !" : "Dernière étape"}
            </h2>
            
            <p className="text-gray-600 max-w-md mx-auto">
              {isSent 
                ? "Les informations ont été transmises à l'équipe Graph2Code. Vous pouvez télécharger une copie pour vos archives." 
                : "Vérifiez que tout est correct, puis envoyez le dossier directement à notre équipe."}
            </p>
            
            {!isSent ? (
              <div className="mt-8">
                <button 
                  onClick={sendToGraph2Code}
                  disabled={isSubmitting}
                  className="w-full max-w-sm mx-auto flex items-center justify-center gap-3 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={24} className="animate-spin" />
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      Envoyer le dossier
                      <Send size={20} />
                    </>
                  )}
                </button>
                <p className="text-xs text-gray-400 mt-4">
                  En cliquant, les données seront transmises sécurisées à graph2code@gmail.com
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 max-w-md mx-auto mt-8">
                <button 
                  onClick={downloadTextSummary}
                  className="flex items-center justify-center gap-3 p-4 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  <Save size={20} className="text-gray-600" />
                  <span className="font-medium text-gray-700">Télécharger ma copie (Résumé)</span>
                </button>
                
                <button 
                  onClick={downloadJSON}
                  className="flex items-center justify-center gap-2 text-sm text-gray-400 hover:text-gray-600 mt-2"
                >
                  <FileJson size={14} />
                  Sauvegarde de secours (JSON)
                </button>
              </div>
            )}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header with Logo */}
      <header className="bg-white border-b border-gray-200 py-4 px-6 md:px-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
             {/* Utilisation de l'API Google Drive export=view pour une meilleure compatibilité hotlinking */}
            <img 
              src="https://drive.google.com/uc?export=view&id=1luIlFnu_tUq9tVK86Bkav7xBwspHDqtV" 
              alt="Graph2Code Logo" 
              className="h-10 w-auto object-contain"
              onError={(e) => {
                // Fallback si l'image ne charge pas
                e.currentTarget.style.display = 'none';
                e.currentTarget.nextElementSibling?.classList.remove('hidden');
              }}
            />
            <span className="hidden text-xl font-bold text-gray-800 tracking-tight">Graph2Code</span>
          </div>
          <div className="text-xs text-gray-500 font-medium bg-gray-100 px-3 py-1 rounded-full">
            Assistant de Conception Web
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <StepIndicator 
        currentStepIndex={currentStepIndex} 
        totalSteps={STEPS.length} 
        stepTitles={STEPS.map(s => s.title)}
      />

      {/* Main Content Area */}
      <main className="flex-grow flex flex-col md:flex-row max-w-7xl mx-auto w-full">
        
        {/* Left: Form */}
        <div className="w-full md:w-3/5 lg:w-1/2 p-6 md:p-12 pb-24 md:pb-12 bg-white">
          <div className="max-w-lg mx-auto h-full flex flex-col">
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">{currentStep.title}</h1>
              <p className="text-gray-500">{currentStep.description}</p>
            </div>

            <div className="flex-grow">
              {renderFormStep()}
            </div>

            {/* Navigation Buttons */}
            {currentStep.id !== 'review' && (
              <div className="mt-10 flex justify-between items-center pt-6 border-t border-gray-100">
                <button
                  onClick={handleBack}
                  disabled={isFirstStep}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-colors
                    ${isFirstStep 
                      ? 'text-gray-300 cursor-not-allowed' 
                      : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  <ArrowLeft size={16} />
                  Précédent
                </button>
                <button
                  onClick={handleNext}
                  className="flex items-center gap-2 px-6 py-2.5 bg-gray-900 hover:bg-black text-white rounded-lg text-sm font-medium shadow-md transition-all hover:shadow-lg"
                >
                  Suivant
                  <ArrowRight size={16} />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right: Visual Preview (Hidden on mobile review step) */}
        <div className="hidden md:block w-full md:w-2/5 lg:w-1/2 sticky top-24 h-[calc(100vh-6rem)] overflow-hidden">
           <VisualPreview stepId={currentStep.id} data={data} />
        </div>
        
        {/* Mobile Preview Toggle could go here, for simplicity we hide preview on small mobile or put it below */}
      </main>
    </div>
  );
}