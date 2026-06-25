import { useState } from 'react';
import { PageHead } from '../components/ui/PageHead';
import { CheckCircle, ChevronDown, ChevronUp, Wrench, Shield, Zap, Lock, PhoneCall } from 'lucide-react';
import { Link } from 'react-router-dom';

const steps = {
  cctv: [
    { title: 'Choose the Right Camera', desc: 'Pick a camera based on your area. Outdoor cameras need weatherproofing. Indoor cameras can be dome or bullet type. Our team can help you choose — just contact us.' },
    { title: 'Plan Camera Positions', desc: 'Cover entry and exit points: doors, gates, driveways. Place cameras at 7–8 feet high for the best angle. Make sure the sun is not directly behind the camera.' },
    { title: 'Run the Cables', desc: 'Use CAT6 cable for IP cameras or RG59 coaxial for analog. Route cables along walls and ceilings. Leave extra cable at each camera location.' },
    { title: 'Mount the Cameras', desc: 'Drill mounting holes and attach the base plate. Connect the cable before tightening. Point the camera toward your target area and tighten all screws.' },
    { title: 'Connect to DVR/NVR', desc: 'Plug each camera cable into the correct port on your DVR or NVR. Connect the DVR/NVR to your TV or monitor via HDMI. Power everything on.' },
    { title: 'Configure & Test', desc: 'Set the date/time on your DVR/NVR. Check all camera feeds are showing correctly. Set up motion detection and recording schedule. Download the app for remote viewing.' },
  ],
  fire: [
    { title: 'Understand Your System', desc: 'Fire Detection and Alarm Systems (FDAS) include smoke detectors, heat detectors, manual call points, and a central fire alarm panel. Professional installation is required by law for commercial properties.' },
    { title: 'Place Detectors Correctly', desc: 'Install smoke detectors on ceilings, at least 30cm from walls. Place heat detectors in kitchens and garages where smoke alarms may false-trigger. Cover every room and hallway.' },
    { title: 'Install Manual Call Points', desc: 'Mount manual break-glass call points near exits and at stairwells. Standard height is 1.4m from the floor. They should be visible and accessible.' },
    { title: 'Wire to the Control Panel', desc: 'Each detector connects back to the main fire alarm panel using 2-core fire-rated cable. Always use proper fire-rated cable — regular cable melts in a fire.' },
    { title: 'Test the System', desc: 'Press the test button on each detector. Activate a manual call point. Confirm the alarm sounds and the panel shows which zone triggered. Reset the panel after testing.' },
    { title: 'Regular Maintenance', desc: 'Test your system monthly. Clean detectors every 6 months — dust causes false alarms. Replace batteries in wireless detectors annually. Schedule an annual professional inspection.' },
  ],
  burglar: [
    { title: 'Assess Your Property', desc: 'Walk around your home or business. Identify all entry points: doors, windows, skylights. Note any dark or hidden areas. This will determine how many sensors you need.' },
    { title: 'Choose Your Sensors', desc: 'Door/window sensors detect when opened. PIR motion sensors detect movement. Glass break sensors detect the sound of breaking glass. Combine types for better coverage.' },
    { title: 'Install Door & Window Sensors', desc: 'The magnet attaches to the door/window, the sensor to the frame. Keep them within 10mm of each other when closed. Test by opening and closing — the alarm panel should register.' },
    { title: 'Install PIR Motion Detectors', desc: 'Mount in corners at 2–2.4m high. Aim across the room, not at a door. Keep away from heat sources like air conditioners and windows with direct sunlight to avoid false alarms.' },
    { title: 'Set Up the Control Panel', desc: 'The panel is the brain of the system. Mount it in a secure, central location. Program entry/exit delay times and your PIN code. Connect the siren/bell box outside.' },
    { title: 'Test & Use Daily', desc: 'Walk through the area while the alarm is armed to confirm all sensors trigger. Practice arming and disarming. Set up mobile app alerts if your system supports it.' },
  ],
};

const faqs = [
  { q: 'Can I install CCTV myself?', a: 'Basic CCTV systems can be DIY-installed. However, for proper placement, cable routing, and configuration, we highly recommend professional installation. AA2000 offers affordable installation packages.' },
  { q: 'Do I need a permit to install a burglar alarm?', a: 'For residential systems, no permit is generally required in the Philippines. For commercial properties, check with your local government unit. Monitored alarms may require registration.' },
  { q: 'How long does professional installation take?', a: 'A typical home CCTV system takes 4–8 hours. Burglar alarms take 3–6 hours. Fire alarm systems for commercial properties may take 1–3 days depending on the size of the building.' },
  { q: 'What happens if power goes out?', a: 'Most security systems have a battery backup. CCTV NVRs and alarm panels usually have 4–8 hours of battery backup. We recommend a UPS (Uninterruptible Power Supply) for extended protection.' },
  { q: 'Is there a warranty on installation?', a: 'Yes. AA2000 provides a 90-day installation warranty on all professional installations. Product warranties from the manufacturer are separate and typically 1–3 years.' },
];

const guides = [
  { key: 'cctv', label: 'CCTV Surveillance', icon: <Shield className="h-6 w-6" />, color: 'text-aa-cyan', bg: 'bg-aa-cyan/10 border-aa-cyan/20' },
  { key: 'fire', label: 'Fire Detection', icon: <Zap className="h-6 w-6" />, color: 'text-orange-500', bg: 'bg-orange-500/10 border-orange-500/20' },
  { key: 'burglar', label: 'Burglar Alarm', icon: <Lock className="h-6 w-6" />, color: 'text-aa-blue', bg: 'bg-aa-blue/10 border-aa-blue/20' },
];

const InstallationGuide = () => {
  const [activeGuide, setActiveGuide] = useState<'cctv' | 'fire' | 'burglar'>('cctv');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <article className="bg-white min-h-screen">
      <PageHead
        title="Installation Guide"
        description="Step-by-step installation guides for CCTV, Fire Alarm, and Burglar Alarm systems. Learn how to set up your AA2000 security system."
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-aa-navy via-aa-navy-light to-aa-blue-dark py-16 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-aa-blue/20 rounded-full mb-6">
            <Wrench className="h-8 w-8 text-aa-cyan" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Installation Guide</h1>
          <p className="text-slate-300 text-lg mb-8">
            Step-by-step tutorials for setting up your security system. Not confident? Our certified technicians are just a call away.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-aa-blue text-slate-900 rounded-full font-bold hover:bg-aa-blue-dark transition-all"
          >
            <PhoneCall className="h-4 w-4" />
            Book Professional Installation
          </Link>
        </div>
      </section>

      {/* Guide Tabs */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          {guides.map((g) => (
            <button
              key={g.key}
              onClick={() => setActiveGuide(g.key as typeof activeGuide)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold border transition-all ${
                activeGuide === g.key
                  ? `${g.bg} ${g.color} border-current shadow-md`
                  : 'bg-white-light text-slate-600 border-slate-200 hover:border-slate-300'
              }`}
            >
              <span className={activeGuide === g.key ? g.color : 'text-slate-400'}>{g.icon}</span>
              {g.label}
            </button>
          ))}
        </div>

        {/* Steps */}
        <div className="space-y-4">
          {steps[activeGuide].map((step, index) => (
            <div
              key={index}
              className="bg-white-light border border-slate-200/50 rounded-2xl p-6 flex gap-5 shadow-sm hover:shadow-md hover:border-aa-blue/20 transition-all"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-aa-blue flex items-center justify-center text-slate-900 font-bold text-sm">
                {index + 1}
              </div>
              <div>
                <h3 className="text-slate-900 font-bold text-lg mb-1">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* DIY vs Pro note */}
        <div className="mt-8 bg-gradient-to-r from-aa-navy to-aa-blue-dark p-6 rounded-2xl text-white flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex-shrink-0">
            <Wrench className="h-10 w-10 text-aa-cyan" />
          </div>
          <div className="flex-grow">
            <h3 className="font-bold text-lg mb-1">Not sure about DIY?</h3>
            <p className="text-slate-300 text-sm">Our certified technicians handle everything — mounting, wiring, configuration, and training. Professional installation comes with a 90-day warranty.</p>
          </div>
          <Link
            to="/contact"
            className="flex-shrink-0 px-6 py-3 bg-aa-blue text-slate-900 rounded-xl font-bold hover:bg-aa-blue-dark transition-colors whitespace-nowrap"
          >
            Get a Quote
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-900 text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white-light border border-slate-200/50 rounded-xl overflow-hidden shadow-sm">
              <button
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full flex items-center justify-between px-6 py-4 text-left font-semibold text-slate-900 hover:text-aa-blue transition-colors"
              >
                <span>{faq.q}</span>
                {openFaq === index ? <ChevronUp className="h-5 w-5 flex-shrink-0" /> : <ChevronDown className="h-5 w-5 flex-shrink-0" />}
              </button>
              {openFaq === index && (
                <div className="px-6 pb-5 text-slate-600 leading-relaxed border-t border-slate-200/40 pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA Bottom */}
      <section className="py-12 px-4 bg-slate-50 text-center">
        <div className="max-w-2xl mx-auto">
          <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-slate-900 mb-3">Need Help with Installation?</h2>
          <p className="text-slate-600 mb-6">Our team is available for on-site assessment, professional installation, and after-sales support.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="px-8 py-3 bg-aa-blue text-slate-900 rounded-full font-bold hover:bg-aa-blue-dark transition-colors">
              Contact Us
            </Link>
            <Link to="/products" className="px-8 py-3 border-2 border-aa-blue text-aa-blue rounded-full font-bold hover:bg-aa-blue/5 transition-colors">
              Browse Products
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
};

export default InstallationGuide;
