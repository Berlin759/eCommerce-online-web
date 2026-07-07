import { useState } from 'react'
import { Shirt, Ruler, Check, ArrowRight, Send, ChevronLeft, Image as ImageIcon } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { submitCustomDesign } from '../api/customDesignService'
import toast from 'react-hot-toast'

const STEP_CONFIG = [
  {
    num: 1,
    title: 'Garment',
    subtitle: 'What type of garment would you like tailored?',
  },
  {
    num: 2,
    title: 'Fabric',
    subtitle: 'Choose your preferred fabric',
  },
  {
    num: 3,
    title: 'Fit',
    subtitle: 'Select your preferred fit',
  },
  {
    num: 4,
    title: 'Size',
    subtitle: 'Enter your measurements',
  },
  {
    num: 5,
    title: 'Details',
    subtitle: 'Add customization details',
  },
  {
    num: 6,
    title: 'Review',
    subtitle: 'Review your custom order',
  },
]

const GARMENT_TYPES = [
  { name: 'Shirt', icon: '👔', description: 'Classic button-down', image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=600&fit=crop' },
  { name: 'Trousers', icon: '👖', description: 'Smart & casual', image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=600&fit=crop' },
  { name: 'Blazer', icon: '🧥', description: 'Sharp & tailored', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop' },
  { name: 'Kurta', icon: '👕', description: 'Traditional elegance', image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&h=600&fit=crop' },
  { name: 'Suit', icon: '🤵', description: 'Full formal wear', image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=600&fit=crop' },
  { name: 'Jacket', icon: '🧥', description: 'Casual layering', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=600&fit=crop' },
]

const FABRIC_TYPES = [
  { name: 'Cotton', color: 'bg-blue-100', desc: 'Breathable & comfortable' },
  { name: 'Linen', color: 'bg-amber-100', desc: 'Lightweight & airy' },
  { name: 'Silk', color: 'bg-pink-100', desc: 'Luxurious & smooth' },
  { name: 'Wool', color: 'bg-gray-200', desc: 'Warm & durable' },
  { name: 'Polyester', color: 'bg-purple-100', desc: 'Wrinkle-resistant' },
  { name: 'Denim', color: 'bg-blue-200', desc: 'Durable & classic' },
]

const FIT_TYPES = [
  { name: 'Slim Fit', icon: '▯', description: 'Modern, close-fitting silhouette' },
  { name: 'Regular Fit', icon: '▭', description: 'Classic, comfortable cut' },
  { name: 'Relaxed Fit', icon: '▬', description: 'Loose, casual fit' },
  { name: 'Tailored Fit', icon: '◈', description: 'Custom-tapered for a sharp look' },
]

export default function CustomDesign() {
  const { isLoggedIn, requireAuth } = useAuth()

  const [step, setStep] = useState(1)
  const [selectedGarment, setSelectedGarment] = useState('')
  const [selectedFabric, setSelectedFabric] = useState('')
  const [selectedFit, setSelectedFit] = useState('')
  const [measurements, setMeasurements] = useState({ chest: '', waist: '', length: '', shoulders: '', sleeve: '' })
  const [description, setDescription] = useState('')
  const [referenceImage, setReferenceImage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const selectedGarmentData = GARMENT_TYPES.find(t => t.name === selectedGarment)
  const selectedFitData = FIT_TYPES.find(f => f.name === selectedFit)
  const previewImage = selectedGarmentData?.image || 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=600&fit=crop'

  const canProceed = () => {
    switch (step) {
      case 1: return !!selectedGarment
      case 2: return !!selectedFabric
      case 3: return !!selectedFit
      case 4: return measurements.chest && measurements.waist && measurements.length
      case 5: return true
      case 6: return true
      default: return false
    }
  }

  const handleNext = () => {
    if (canProceed() && step < 6) {
      setStep(step + 1)
    }
  }

  const handleSubmit = () => {
    requireAuth(async () => {
      setSubmitting(true)
      try {
        const result = await submitCustomDesign({
          garmentType: selectedGarment,
          fabric: selectedFabric,
          fit: selectedFit,
          measurements,
          description,
          referenceImage: referenceImage || undefined,
        })
        if (result.success) {
          setSubmitted(true)
          setShowSuccess(true)
          toast.success(result.message || 'Tailoring request submitted!')
        } else {
          toast.error(result.message || 'Failed to submit')
        }
      } catch (err) {
        toast.error(err?.message || 'Something went wrong')
      } finally {
        setSubmitting(false)
      }
    })
  }

  const handleReset = () => {
    setStep(1)
    setSelectedGarment('')
    setSelectedFabric('')
    setSelectedFit('')
    setMeasurements({ chest: '', waist: '', length: '', shoulders: '', sleeve: '' })
    setDescription('')
    setReferenceImage('')
    setSubmitted(false)
    setShowSuccess(false)
  }

  if (showSuccess) {
    return (
      <div className="bg-gray-50 min-h-screen">
        <div className="bg-dark text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <div className="w-20 h-20 bg-green-400 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-white" />
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Tailoring Request Submitted!</h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Thank you! Our expert tailors will review your custom order and get back to you within 24 hours with a quote.
            </p>
          </div>
        </div>
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-sm p-8 text-center">
            <div className="mb-6">
              <h2 className="text-2xl font-semibold mb-4">What happens next?</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                <div className="bg-brand-50 rounded-xl p-4">
                  <div className="w-10 h-10 bg-brand-600 text-white rounded-full flex items-center justify-center font-bold mb-3">1</div>
                  <h3 className="font-semibold mb-2">Review</h3>
                  <p className="text-sm text-gray-600">Our tailors review your measurements and preferences.</p>
                </div>
                <div className="bg-brand-50 rounded-xl p-4">
                  <div className="w-10 h-10 bg-brand-600 text-white rounded-full flex items-center justify-center font-bold mb-3">2</div>
                  <h3 className="font-semibold mb-2">Quote</h3>
                  <p className="text-sm text-gray-600">You will receive a detailed quote and estimated timeline.</p>
                </div>
                <div className="bg-brand-50 rounded-xl p-4">
                  <div className="w-10 h-10 bg-brand-600 text-white rounded-full flex items-center justify-center font-bold mb-3">3</div>
                  <h3 className="font-semibold mb-2">Stitching</h3>
                  <p className="text-sm text-gray-600">Once approved, our artisans begin crafting your garment.</p>
                </div>
              </div>
            </div>
            <button onClick={handleReset} className="btn-primary">
              Create Another Design
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-dark text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <Shirt className="w-16 h-16 mx-auto mb-4" />
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Custom Tailoring</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Get garments tailored to your exact measurements. Perfect fit, every time.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-sm p-8 mb-8">
            {/* Progress Steps */}
            <div className="flex justify-between mb-8 overflow-x-auto pb-4">
              {STEP_CONFIG.map((s) => (
                <div key={s.num} className="flex flex-col items-center min-w-[60px] sm:min-w-[80px]">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm ${
                    step >= s.num
                      ? 'bg-brand-600 text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}>
                    {step > s.num ? <Check className="w-5 h-5" /> : s.num}
                  </div>
                  <span className="text-xs mt-2 text-center hidden sm:block">{s.title}</span>
                </div>
              ))}
            </div>

            {/* Step 1: Choose Garment Type */}
            {step === 1 && (
              <div>
                <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                  <Shirt className="w-6 h-6 text-brand-600" />
                  {STEP_CONFIG[0].subtitle}
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {GARMENT_TYPES.map((type) => (
                    <button
                      key={type.name}
                      onClick={() => setSelectedGarment(type.name)}
                      className={`p-6 rounded-xl border-2 text-left transition-all ${
                        selectedGarment === type.name
                          ? 'border-brand-600 bg-brand-50 shadow-md'
                          : 'border-gray-200 hover:border-brand-300 hover:shadow-sm'
                      }`}
                    >
                      <span className="text-4xl mb-3 block">{type.icon}</span>
                      <h3 className="font-semibold text-gray-900">{type.name}</h3>
                      <p className="text-sm text-gray-500 mt-1">{type.description}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Select Fabric */}
            {step === 2 && (
              <div>
                <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                  <Shirt className="w-6 h-6 text-brand-600" />
                  {STEP_CONFIG[1].subtitle}
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {FABRIC_TYPES.map((fabric) => (
                    <button
                      key={fabric.name}
                      onClick={() => setSelectedFabric(fabric.name)}
                      className={`p-6 rounded-xl border-2 text-center transition-all ${
                        selectedFabric === fabric.name
                          ? 'border-brand-600 bg-brand-50 shadow-md'
                          : 'border-gray-200 hover:border-brand-300 hover:shadow-sm'
                      }`}
                    >
                      <div className={`w-14 h-14 mx-auto rounded-full mb-3 ${fabric.color} ring-4 ${selectedFabric === fabric.name ? 'ring-brand-200' : 'ring-gray-100'}`} />
                      <h3 className="font-semibold text-gray-900">{fabric.name}</h3>
                      <p className="text-xs text-gray-500 mt-1">{fabric.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Fit */}
            {step === 3 && (
              <div>
                <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                  <Ruler className="w-6 h-6 text-brand-600" />
                  {STEP_CONFIG[2].subtitle}
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {FIT_TYPES.map((fit) => (
                    <button
                      key={fit.name}
                      onClick={() => setSelectedFit(fit.name)}
                      className={`p-4 rounded-xl border-2 text-center transition-all ${
                        selectedFit === fit.name
                          ? 'border-brand-600 bg-brand-50 shadow-md'
                          : 'border-gray-200 hover:border-brand-300 hover:shadow-sm'
                      }`}
                    >
                      <span className="text-3xl text-brand-600 block mb-2">{fit.icon}</span>
                      <span className="font-medium text-gray-700">{fit.name}</span>
                      <p className="text-xs text-gray-500 mt-1">{fit.description}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 4: Measurements */}
            {step === 4 && (
              <div>
                <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                  <Ruler className="w-6 h-6 text-brand-600" />
                  {STEP_CONFIG[3].subtitle}
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                    { key: 'chest', label: 'Chest (inches)', placeholder: 'e.g. 40' },
                    { key: 'waist', label: 'Waist (inches)', placeholder: 'e.g. 32' },
                    { key: 'length', label: 'Length (inches)', placeholder: 'e.g. 28' },
                    { key: 'shoulders', label: 'Shoulders (inches)', placeholder: 'e.g. 18' },
                    { key: 'sleeve', label: 'Sleeve (inches)', placeholder: 'e.g. 24' },
                  ].map((field) => (
                    <div key={field.key}>
                      <label className="block text-sm font-medium text-gray-700 mb-2">{field.label}</label>
                      <input
                        type="number"
                        value={measurements[field.key]}
                        onChange={(e) => setMeasurements({ ...measurements, [field.key]: e.target.value })}
                        placeholder={field.placeholder}
                        className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 5: Additional Details */}
            {step === 5 && (
              <div>
                <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                  <ImageIcon className="w-6 h-6 text-brand-600" />
                  {STEP_CONFIG[4].subtitle}
                </h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Describe your requirements <span className="text-gray-400">(optional)</span>
                    </label>
                    <textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Tell us about specific details... pocket styles, collar type, button preferences, stitching color, etc."
                      rows={4}
                      className="w-full border border-gray-300 rounded-xl p-4 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none resize-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Reference image URL <span className="text-gray-400">(optional)</span>
                    </label>
                    <input
                      type="url"
                      value={referenceImage}
                      onChange={(e) => setReferenceImage(e.target.value)}
                      placeholder="Paste a link to an image of a style you like..."
                      className="w-full border border-gray-300 rounded-xl p-4 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none"
                    />
                    {referenceImage && (
                      <div className="mt-3">
                        <img
                          src={referenceImage}
                          alt="Reference"
                          className="w-32 h-32 object-cover rounded-lg border border-gray-200"
                          onError={(e) => { e.target.style.display = 'none' }}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Step 6: Review */}
            {step === 6 && (
              <div>
                <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                  <Shirt className="w-6 h-6 text-brand-600" />
                  {STEP_CONFIG[5].subtitle}
                </h2>
                <div className="bg-gray-50 rounded-xl p-6">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <div className="rounded-xl overflow-hidden border-4 border-brand-200">
                        <img
                          src={previewImage}
                          alt={`${selectedGarment} in ${selectedFabric}`}
                          className="w-full h-80 object-cover"
                        />
                      </div>
                      <div className="flex flex-wrap gap-2 mt-3">
                        <span className="bg-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm">
                          {selectedGarment}
                        </span>
                        <span className="bg-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm">
                          {selectedFabric}
                        </span>
                        <span className="bg-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm">
                          {selectedFit}
                        </span>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Your Selections:</h3>
                      <ul className="space-y-4">
                        <li className="flex items-center justify-between p-3 bg-white rounded-lg">
                          <span className="text-gray-600 flex items-center gap-2">
                            <span className="text-lg">👔</span> Garment
                          </span>
                          <span className="font-semibold text-gray-900">{selectedGarment}</span>
                        </li>
                        <li className="flex items-center justify-between p-3 bg-white rounded-lg">
                          <span className="text-gray-600 flex items-center gap-2">
                            <span className="w-4 h-4 rounded-full inline-block bg-blue-200" />
                            Fabric
                          </span>
                          <span className="font-semibold text-gray-900">{selectedFabric}</span>
                        </li>
                        <li className="flex items-center justify-between p-3 bg-white rounded-lg">
                          <span className="text-gray-600 flex items-center gap-2">
                            <Ruler className="w-4 h-4 text-brand-600" /> Fit
                          </span>
                          <span className="font-semibold text-gray-900">{selectedFit}</span>
                        </li>
                        <li className="p-3 bg-white rounded-lg">
                          <span className="text-gray-600 block mb-1 text-sm">Measurements</span>
                          <div className="flex flex-wrap gap-2">
                            {Object.entries(measurements).filter(([, v]) => v).map(([key, val]) => (
                              <span key={key} className="text-xs bg-gray-100 px-2 py-1 rounded font-medium text-gray-700">
                                {key}: {val}"
                              </span>
                            ))}
                          </div>
                        </li>
                        {description && (
                          <li className="p-3 bg-white rounded-lg">
                            <span className="text-gray-600 block mb-1 text-sm">Additional Notes</span>
                            <span className="font-medium text-gray-900 text-sm">{description}</span>
                          </li>
                        )}
                      </ul>
                      <div className="mt-6 pt-6 border-t border-gray-200">
                        <p className="text-gray-600 mb-4 text-sm">
                          Our team of expert tailors will review your order and provide a detailed quote within 24 hours.
                        </p>
                        <button
                          onClick={handleSubmit}
                          disabled={submitting || !isLoggedIn()}
                          className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {submitting ? (
                            <>Submitting...</>
                          ) : !isLoggedIn() ? (
                            <>Sign In to Submit Request</>
                          ) : (
                            <><Send className="w-4 h-4" /> Submit Tailoring Request</>
                          )}
                        </button>
                        {!isLoggedIn() && (
                          <p className="text-xs text-gray-400 text-center mt-2">
                            You will be prompted to sign in before submitting
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t">
              {step > 1 ? (
                <button
                  onClick={() => setStep(step - 1)}
                  className="px-6 py-3 border-2 border-gray-300 rounded-lg font-medium hover:border-brand-600 transition-colors flex items-center gap-2"
                >
                  <ChevronLeft className="w-5 h-5" /> Previous
                </button>
              ) : (
                <div />
              )}
              {step < 6 ? (
                <button
                  onClick={handleNext}
                  disabled={!canProceed()}
                  className="ml-auto btn-primary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue <ArrowRight className="w-5 h-5" />
                </button>
              ) : (
                <div />
              )}
            </div>
          </div>

          {/* Help Section */}
          <div className="bg-dark rounded-2xl p-8 text-center text-white">
            <h3 className="text-xl font-semibold mb-4">Need Help with Measurements?</h3>
            <p className="text-gray-400 mb-6">
              Our expert tailors can guide you through the measurement process. Book a free consultation today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-accent">Book Virtual Appointment</button>
              <button className="btn-secondary !text-white !border-gray-600">Call +91 7434080899</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
