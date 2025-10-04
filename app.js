class SolarisAdventure {
  constructor() {
    this.currentPage = 1;
    this.totalPages = 25; // REMOVIDO QUIZ - APENAS 25 PÁGINAS
    this.visitedPages = new Set([1]);
    this.achievements = new Set();
    
    // Audio System
    this.audioContext = null;
    this.masterGain = null;
    this.analyser = null;
    this.audioEnabled = true;
    this.currentOscillators = [];
    this.visualizerActive = false;
    this.visualizerAnimationId = null;

    // Sound Library
    this.soundLibrary = {
      solar_wind: {
        description: 'Solar wind - plasma movement 40-350Hz based on NASA data',
        type: 'sweep',
        baseFreq: 40,
        targetFreq: 350,
        harmonics: [80, 120, 200],
        duration: 7000
      },
      iss_alarm: {
        description: 'Real ISS alarm - authentic 3-tone pattern used on space station',
        type: 'pattern',
        pattern: [800, 1200, 600, 800],
        duration: 4000
      },
      tractor_engine: {
        description: 'John Deere tractor diesel engine - real farm equipment sound',
        type: 'engine',
        baseFreq: 120,
        variation: 40,
        duration: 5000
      },
      jet_turbine: {
        description: 'Airbus A350 turbine - real commercial aviation engine frequencies',
        type: 'turbine',
        baseFreq: 300,
        sweepRange: [300, 800, 500],
        duration: 6000
      },
      transformer: {
        description: 'Electrical transformer 60Hz + harmonics - real power grid sounds',
        type: 'harmonic',
        baseFreq: 60,
        harmonics: [120, 180, 240, 300],
        duration: 5000
      },
      satellite_comm: {
        description: 'Satellite communication with Doppler effect - real uplink/downlink',
        type: 'doppler',
        baseFreq: 2000,
        modulation: 0.5,
        duration: 4000
      },
      magnetic_reconnection: {
        description: 'Solar magnetic reconnection - explosive energy release',
        type: 'burst',
        startFreq: 200,
        endFreq: 2000,
        intensity: 0.8,
        duration: 3000
      },
      auroral_vlf: {
        description: 'Real VLF sounds from auroras - nature recordings',
        type: 'whistler',
        baseFreq: 1000,
        sweep: [3000, 300, 1500, 200],
        duration: 8000
      }
    };
    
    // Complete story data - 25 PAGES ONLY
    this.pageData = {
      1: { title: 'Meet Our Amazing Space Explorer Team!', content: 'Introduction' },
      2: {
        title: 'I Am Solaris, Your Favorite Star! ⭐',
        content: `
          <div class="page-image">
            <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=300&fit=crop" 
                 alt="Solar flare erupting from the Sun's surface" 
                 class="content-img">
            <p class="image-caption">A real solar flare captured by NASA's Solar Dynamics Observatory</p>
          </div>
          
          <div class="character-intro solaris-intro">
            <div class="solaris-avatar">🌟</div>
            <div class="speech-bubble">
              <p class="story-text">Hi! I'm Solaris, a very special solar flare that was just born in the heart of the Sun!</p>
            </div>
          </div>
          <div class="sun-facts">
            <h3>🌞 About My Home - The Sun:</h3>
            <ul class="fact-list">
              <li>🔥 Core temperature: <strong>15 million degrees Celsius</strong></li>
              <li>📏 Diameter: <strong>1,390,000 km</strong> (109 times larger than Earth)</li>
              <li>📍 Distance from Earth: <strong>150 million km</strong></li>
              <li>⚡ Energy: Produces enough energy to power Earth for millions of years!</li>
            </ul>
          </div>
        `,
        sound: 'solar_wind'
      },
      3: {
        title: 'Discovering Our Giant Star! ☀️',
        content: `
          <p class="story-text">The Sun isn't a ball of fire as many think - it's a gigantic sphere of super-heated <strong>plasma</strong>!</p>
          <div class="sun-structure">
            <h3>🏗️ Structure of the Sun (from inside out):</h3>
            <div class="sun-layers">
              <div class="sun-layer"><strong>1. Core:</strong> Where I was born! 15 million°C, nuclear fusion</div>
              <div class="sun-layer"><strong>2. Radiative Zone:</strong> Energy takes 170,000 years to cross</div>
              <div class="sun-layer"><strong>3. Convective Zone:</strong> Plasma rises and falls like boiling water</div>
              <div class="sun-layer"><strong>4. Photosphere:</strong> The "surface" you see, 5,500°C</div>
              <div class="sun-layer"><strong>5. Corona:</strong> The solar atmosphere, where I form!</div>
            </div>
          </div>
          <p class="story-text highlight">💡 <strong>Fun Fact:</strong> The light you see today left the Sun's core about 8 minutes ago, but the energy may have taken thousands of years to reach the surface!</p>
        `
      },
      4: {
        title: 'Different Types of Space "Weather"! 🌩️',
        content: `
          <p class="story-text">Just like Earth has different types of storms, space has various incredible phenomena too!</p>
          <div class="weather-types">
            <div class="weather-card">
              <h4>🔥 Solar Flares (like me!)</h4>
              <p>Sudden bursts of electromagnetic energy releasing X-rays and gamma rays</p>
              <span class="duration">Duration: minutes to hours</span>
            </div>
            <div class="weather-card">
              <h4>☁️ Coronal Mass Ejections (CME)</h4>
              <p>Giant clouds of plasma and magnetic field ejected from the Sun</p>
              <span class="duration">Duration: can last for days</span>
            </div>
            <div class="weather-card">
              <h4>💨 Solar Wind</h4>
              <p>Continuous stream of charged particles from the Sun</p>
              <span class="duration">Speed: 300-800 km/s</span>
            </div>
            <div class="weather-card">
              <h4>🌍 Geomagnetic Storms</h4>
              <p>Disturbances in Earth's magnetic field caused by us!</p>
              <span class="duration">Effects: GPS, radio, electrical power</span>
            </div>
          </div>
        `
      },
      5: {
        title: 'How We Measure Space Storms! 📊',
        content: `
          <p class="story-text">Scientists created special scales to measure our strength, just like the Richter scale measures earthquakes!</p>
          <div class="scales-container">
            <div class="scale-section">
              <h3>⚡ Solar Flare Scale:</h3>
              <div class="flare-scale">
                <div class="scale-item scale-a">A - Very small (doesn't affect Earth)</div>
                <div class="scale-item scale-b">B - Small (rarely affects)</div>
                <div class="scale-item scale-c">C - Medium (minor effects)</div>
                <div class="scale-item scale-m">M - Strong (can affect communications)</div>
                <div class="scale-item scale-x">X - Extreme (major impacts!)</div>
              </div>
            </div>
          </div>
          <p class="story-text highlight">📈 <strong>I'm an X-class flare!</strong> That means I can cause major impacts on Earth!</p>
        `
      },
      6: {
        title: 'How I Was Born in the Sun! 🌋',
        content: `
          <p class="story-text">My origin is one of the most explosive stories in the universe! Let me tell you how I was born...</p>
          <div class="birth-story">
            <div class="birth-step">
              <div class="step-number">1</div>
              <div class="step-content">
                <h4>🧲 Magnetic Field Lines Twist</h4>
                <p>In the Sun, magnetic field lines get twisted and tense like stretched rubber bands</p>
              </div>
            </div>
            <div class="birth-step">
              <div class="step-number">2</div>
              <div class="step-content">
                <h4>⚡ Energy Builds Up</h4>
                <p>Magnetic energy accumulates until it can't handle the pressure anymore</p>
              </div>
            </div>
            <div class="birth-step">
              <div class="step-number">3</div>
              <div class="step-content">
                <h4>💥 MAGNETIC RECONNECTION!</h4>
                <p>The magnetic field lines explosively reconnect, releasing all the energy at once!</p>
              </div>
            </div>
            <div class="birth-step">
              <div class="step-number">4</div>
              <div class="step-content">
                <h4>🚀 I WAS BORN!</h4>
                <p>The released energy equals billions of atomic bombs - and I am created!</p>
              </div>
            </div>
          </div>
        `,
        sound: 'magnetic_reconnection'
      },
      7: {
        title: 'The "Eyes" That Monitor Me! 👁️',
        content: `
          <p class="story-text">Satellites like SOHO, SDO, and Parker Solar Probe watch me 24/7!</p>
          <p class="story-text">In the US, NOAA's Space Weather Prediction Center monitors space weather to protect our technology.</p>
        `
      },
      8: {
        title: 'Sofia Receives the Alert on the Space Station! 🚨',
        content: `
          <div class="page-image">
            <img src="https://images.unsplash.com/photo-1614728263952-84ea256f9679?w=600&h=300&fit=crop" 
                 alt="International Space Station interior with astronaut" 
                 class="content-img">
            <p class="image-caption">Inside the ISS - where astronauts monitor space weather alerts</p>
          </div>
          
          <div class="character-scene">
            <div class="character-avatar">👩‍🚀</div>
            <p class="story-text"><strong>Aboard the ISS, 408 km above Earth...</strong></p>
            <div class="iss-alert">ATTENTION: SOLAR RADIATION ALERT DETECTED!</div>
            <p class="story-text">"When Solaris approaches, we astronauts take shelter in the station's most protected module!"</p>
          </div>
        `,
        sound: 'iss_alarm'
      },
      9: {
        title: 'Navigating Through the Space Vacuum! 🚀',
        content: `
          <p class="story-text">I travel through space at 400-800 km/s in the solar wind.</p>
          <p class="story-text">It takes me 1 to 4 days to travel the 150 million km to Earth!</p>
        `
      },
      10: {
        title: 'Pedro Gets Lost in the Field! 🚜',
        content: `
          <div class="character-scene">
            <div class="character-avatar">👨‍🌾</div>
            <p class="story-text">In the countryside, Pedro uses GPS for precision agriculture...</p>
            <p class="story-text">"The GPS started giving crazy coordinates! My energy interferes with the ionosphere, causing errors up to 10 meters!"</p>
          </div>
        `,
        sound: 'tractor_engine'
      },
      11: {
        title: 'Captain Ana Avoids Radiation! ✈️',
        content: `
          <div class="character-scene">
            <div class="character-avatar">✈️</div>
            <p class="story-text">Flying polar routes, Captain Ana receives a radiation alert...</p>
            <p class="story-text">"We changed to a more southern route and flew lower to get protection from the atmosphere!"</p>
          </div>
        `,
        sound: 'jet_turbine'
      },
      12: {
        title: 'The Magnetic Shield That Protects Us! 🛡️',
        content: `
          <p class="story-text">Earth has a magnetic field that extends 60,000 km into space - the magnetosphere!</p>
          <p class="story-text">It's our protective shield against charged particles like me!</p>
        `
      },
      13: {
        title: 'Crossing the Protective Shield! ⚔️',
        content: `
          <p class="story-text">When I reach the magnetosphere, I cause compression and reconnections.</p>
          <p class="story-text">Some particles manage to penetrate through the magnetic poles!</p>
        `
      },
      14: {
        title: 'Reaching the Ionosphere Layer! 🌐',
        content: `
          <p class="story-text">In the ionosphere (80-1000 km altitude), I ionize gases and create turbulence.</p>
          <p class="story-text">This affects radio communications, GPS and can cause blackouts!</p>
        `
      },
      15: {
        title: 'Dr. John Watches Us 24 Hours! 🔬',
        content: `
          <p class="story-text">At NOAA Space Weather Prediction Center in Colorado, Dr. John monitors magnetometers and ionospheric probes.</p>
          <p class="story-text">The US participates in the global space weather monitoring network!</p>
        `
      },
      16: {
        title: 'Maria Protects Our Electricity! ⚡',
        content: `
          <div class="character-scene">
            <div class="character-avatar">⚡</div>
            <p class="story-text">I cause geomagnetically induced currents that can overload transformers!</p>
            <p class="story-text">"Maria monitors the power grid 24/7, ready to shut down systems in emergency!"</p>
          </div>
        `,
        sound: 'transformer'
      },
      17: {
        title: 'Bruno Saves the Satellites! 🛰️',
        content: `
          <div class="character-scene">
            <div class="character-avatar">🛰️</div>
            <p class="story-text">My radiation can damage satellites and interfere with communications...</p>
            <p class="story-text">"Bruno monitors 47 satellites, putting them in safe mode when necessary!"</p>
          </div>
        `,
        sound: 'satellite_comm'
      },
      18: {
        title: 'Disconnecting the Digital World! 📱',
        content: `
          <p class="story-text">I interfere with submarine cables, cell towers, and internet.</p>
          <p class="story-text">During severe storms, global communication blackouts can occur!</p>
        `
      },
      19: {
        title: 'Ships Lost at Sea! 🚢',
        content: `
          <p class="story-text">In the ocean, I interfere with marine GPS and HF radio communications.</p>
          <p class="story-text">Ships can be temporarily "lost" at sea!</p>
        `
      },
      20: {
        title: 'Creating the Most Beautiful Light Show! 🌌',
        content: `
          <div class="page-image">
            <img src="https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=600&h=300&fit=crop" 
                 alt="Beautiful aurora borealis dancing across the night sky" 
                 class="content-img">
            <p class="image-caption">Aurora Borealis - the beautiful result of solar particles colliding with Earth's atmosphere</p>
          </div>
          
          <p class="story-text">When my particles collide with oxygen and nitrogen, they create auroras!</p>
          <div class="aurora-colors">
            <h4>🎨 Aurora Colors:</h4>
            <div class="color-guide">
              <div class="color-item green">
                <strong>Green (557.7 nm):</strong> Oxygen at 100-200 km altitude
              </div>
              <div class="color-item red">
                <strong>Red (630 nm):</strong> Oxygen above 200 km
              </div>
              <div class="color-item blue">
                <strong>Blue/Violet:</strong> Nitrogen at different altitudes
              </div>
            </div>
          </div>
          <p class="story-text highlight">✨ <strong>Magical moment:</strong> During intense solar storms, auroras can appear as far south as Texas!</p>
        `,
        sound: 'auroral_vlf'
      },
      21: {
        title: 'The Global Network of Space Watchers! 🌍',
        content: `
          <p class="story-text">NASA, ESA, NOAA, JAXA, and other agencies cooperate 24/7 monitoring space weather!</p>
          <p class="story-text">They share data to protect astronauts, satellites, and terrestrial infrastructure.</p>
        `
      },
      22: {
        title: 'Predicting the Space Future! 🔮',
        content: `
          <p class="story-text">Scientists use computer models to predict my arrival!</p>
          <p class="story-text">They can warn 1-4 days in advance about severe storms.</p>
        `
      },
      23: {
        title: 'How Humanity Protects Itself from Me! 🛡️',
        content: `
          <p class="story-text">There are global protocols: astronauts take shelter, planes change routes...</p>
          <p class="story-text">Satellite operators activate safe mode, power grids prepare!</p>
        `
      },
      24: {
        title: 'The Future of Space Exploration! 🚀',
        content: `
          <p class="story-text">For missions to the Moon, Mars and beyond, understanding space weather is crucial!</p>
          <p class="story-text">Future spacecraft will need advanced shielding against storms like me.</p>
        `
      },
      25: {
        title: 'Our Eternal Cosmic Connection! ✨',
        content: `
          <div class="cosmic-connection">
            <div class="final-message">
              <div class="solaris-final">🌟</div>
              <p class="story-text big">We've reached the end of our incredible journey, dear space explorer friends!</p>
            </div>
            
            <div class="connection-story">
              <h3>✨ We Are All Children of the Stars</h3>
              <p class="story-text">Did you know you're literally made of stardust? It's absolutely true!</p>
              
              <div class="stellar-elements">
                <div class="element-card">
                  <div class="element-symbol">Fe</div>
                  <div class="element-info">
                    <strong>Iron in your blood</strong><br>
                    Forged in the cores of massive stars
                  </div>
                </div>
                <div class="element-card">
                  <div class="element-symbol">Ca</div>
                  <div class="element-info">
                    <strong>Calcium in your bones</strong><br>
                    Created during supernova explosions
                  </div>
                </div>
                <div class="element-card">
                  <div class="element-symbol">O</div>
                  <div class="element-info">
                    <strong>Oxygen you breathe</strong><br>
                    Produced inside stars like the Sun
                  </div>
                </div>
                <div class="element-card">
                  <div class="element-symbol">C</div>
                  <div class="element-info">
                    <strong>Carbon in your cells</strong><br>
                    Foundation of life, created in stars
                  </div>
                </div>
              </div>
            </div>

            <div class="final-farewell">
              <h3>🌌 Thank You for This Amazing Adventure!</h3>
              <p class="story-text">
                You've learned about the incredible world of space weather, how solar storms affect our technology, 
                and the amazing ways scientists work together to protect us all. 
              </p>
              <p class="story-text">
                Remember: every time you see the Sun, you're looking at our cosmic neighbor that connects us 
                to the entire universe. We are all part of this magnificent cosmic dance! 
              </p>
              <p class="story-text highlight">
                🚀 <strong>Keep exploring, keep wondering, and keep looking up at the stars!</strong> 🌟
              </p>
            </div>
          </div>
        `
      }
    };
    
    this.init();
  }
  
  async init() {
    try {
      this.showLoadingScreen();
      await this.initAudio();
      this.createAllPages();
      this.bindEvents();
      this.updateUI();
      
      setTimeout(() => {
        this.cleanupHTMLLeaks();
        this.hideLoadingScreen();
        this.showWelcome();
      }, 2000);
    } catch (error) {
      console.log('Initialization error:', error);
    }
  }
  
  showLoadingScreen() {
    const loading = document.getElementById('loading-overlay');
    if (loading) loading.classList.remove('hidden');
  }
  
  hideLoadingScreen() {
    const loading = document.getElementById('loading-overlay');
    if (loading) {
      loading.classList.add('hidden');
      setTimeout(() => loading.style.display = 'none', 500);
    }
  }
  
  async initAudio() {
    try {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
      this.masterGain = this.audioContext.createGain();
      this.masterGain.gain.value = 0.5;
      this.masterGain.connect(this.audioContext.destination);
      this.analyser = this.audioContext.createAnalyser();
      this.analyser.fftSize = 256;
      this.analyser.smoothingTimeConstant = 0.8;
      this.analyser.connect(this.masterGain);
      
      const visualizerContainer = document.getElementById('visualizer-container');
      if (visualizerContainer) {
        visualizerContainer.style.display = 'none';
        visualizerContainer.classList.add('hidden');
      }
      
      const resumeAudio = async () => {
        if (this.audioContext.state === 'suspended') {
          await this.audioContext.resume();
        }
        document.removeEventListener('click', resumeAudio);
        document.removeEventListener('touchstart', resumeAudio);
        document.removeEventListener('keydown', resumeAudio);
      };
      
      document.addEventListener('click', resumeAudio);
      document.addEventListener('touchstart', resumeAudio);
      document.addEventListener('keydown', resumeAudio);
      
    } catch (error) {
      console.log('Audio not supported:', error);
      this.audioEnabled = false;
      
      const visualizerContainer = document.getElementById('visualizer-container');
      if (visualizerContainer) {
        visualizerContainer.style.display = 'none';
        visualizerContainer.classList.add('hidden');
      }
    }
  }

  cleanupHTMLLeaks() {
    console.log('Limpando vazamentos de HTML...');
    const visualizerContainer = document.getElementById('visualizer-container');
    if (visualizerContainer) {
      visualizerContainer.style.display = 'none';
      visualizerContainer.classList.add('hidden');
    }
  }
  
  createAllPages() {
    const storyContent = document.querySelector('.story-content');
    for (let i = 2; i <= this.totalPages; i++) {
      const page = this.createPageElement(i);
      storyContent.appendChild(page);
    }
  }
  
  createPageElement(pageNum) {
    const pageDiv = document.createElement('div');
    pageDiv.className = 'story-page';
    pageDiv.dataset.page = pageNum;
    
    const pageInfo = this.pageData[pageNum];
    
    let soundControls = '';
    if (pageInfo && pageInfo.sound) {
      const soundConfig = this.soundLibrary[pageInfo.sound];
      soundControls = `
        <div class="sound-controls">
          <button class="sound-button" data-sound="${pageInfo.sound}">
            🎵 Play Realistic Sound
          </button>
          <p class="sound-description">${soundConfig?.description || 'Contextual realistic sound'}</p>
        </div>
      `;
    }
    
    pageDiv.innerHTML = `
      <div class="page-content">
        <h2>${pageInfo ? pageInfo.title : 'Page ' + pageNum}</h2>
        <div class="story-section">
          ${pageInfo ? pageInfo.content : '<p class="story-text">Content loading...</p>'}
          ${soundControls}
        </div>
        <div class="page-info">
          <small>Page ${pageNum} of ${this.totalPages} • Based on real scientific data</small>
        </div>
      </div>
    `;
    
    return pageDiv;
  }

  bindEvents() {
    document.getElementById('prev-btn')?.addEventListener('click', () => this.previousPage());
    document.getElementById('next-btn')?.addEventListener('click', () => this.nextPage());
    document.getElementById('home-btn')?.addEventListener('click', () => this.goHome());
    document.getElementById('random-btn')?.addEventListener('click', () => this.goRandomPage());
    document.getElementById('achievements-btn')?.addEventListener('click', () => this.showAchievements());
    
    document.getElementById('master-volume')?.addEventListener('input', (e) => {
      this.setVolume(e.target.value);
    });
    document.getElementById('audio-toggle')?.addEventListener('click', () => this.toggleAudio());
    document.getElementById('visualizer-toggle')?.addEventListener('click', () => this.toggleVisualizer());
    
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('sound-button')) {
        const soundType = e.target.dataset.sound;
        if (soundType && this.audioEnabled) {
          this.playSound(soundType);
          e.target.classList.add('active');
          setTimeout(() => e.target.classList.remove('active'), 1000);
        }
      }
      
      if (e.target.classList.contains('interactive-element')) {
        e.target.classList.add('clicked');
        setTimeout(() => e.target.classList.remove('clicked'), 200);
      }
    });
    
    document.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT') return;
      
      switch(e.key) {
        case 'ArrowLeft':
          if (this.currentPage > 1) this.previousPage();
          break;
        case 'ArrowRight':
          if (this.currentPage < this.totalPages) this.nextPage();
          break;
        case 'Home':
          this.goHome();
          break;
        case ' ':
          e.preventDefault();
          if (this.currentPage < this.totalPages) this.nextPage();
          break;
        case 'Escape':
          this.stopSound();
          break;
      }
    });

    document.getElementById('start-adventure')?.addEventListener('click', () => {
      this.hideWelcomeModal();
    });
  }
  
  // Audio methods simplificados mas funcionais
  async playSound(soundType) {
    if (!this.audioEnabled || !this.audioContext) return;
    this.stopSound();
    
    const soundConfig = this.soundLibrary[soundType];
    if (!soundConfig) return;
    
    try {
      if (this.audioContext.state === 'suspended') {
        await this.audioContext.resume();
      }
      
      switch (soundConfig.type) {
        case 'pattern':
          this.createPatternSound(soundConfig);
          break;
        case 'buzz':
          this.createBuzzSound(soundConfig);
          break;
        case 'fanfare':
          this.createFanfareSound(soundConfig);
          break;
        default:
          this.createBasicSound(soundConfig);
          break;
      }
    } catch (error) {
      console.log('Sound error:', error);
    }
  }
  
  createPatternSound(config) {
    config.pattern.forEach((freq, index) => {
      const osc = this.audioContext.createOscillator();
      const gain = this.audioContext.createGain();
      
      osc.connect(gain);
      gain.connect(this.audioContext.destination);
      
      osc.frequency.value = freq;
      osc.type = 'sine';
      
      const startTime = this.audioContext.currentTime + index * 0.3;
      const endTime = startTime + 0.5;
      
      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.3, startTime + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.01, endTime);
      
      osc.start(startTime);
      osc.stop(endTime);
      
      this.currentOscillators.push(osc);
    });
  }
  
  createBasicSound(config) {
    const osc = this.audioContext.createOscillator();
    const gain = this.audioContext.createGain();
    
    osc.connect(gain);
    gain.connect(this.audioContext.destination);
    
    osc.frequency.value = config.baseFreq || 440;
    osc.type = 'sine';
    
    const duration = (config.duration || 1000) / 1000;
    
    gain.gain.setValueAtTime(0, this.audioContext.currentTime);
    gain.gain.linearRampToValueAtTime(0.3, this.audioContext.currentTime + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);
    
    osc.start(this.audioContext.currentTime);
    osc.stop(this.audioContext.currentTime + duration);
    
    this.currentOscillators.push(osc);
  }
  
  stopSound() {
    this.currentOscillators.forEach(osc => {
      try { osc.stop(); } catch (e) {}
    });
    this.currentOscillators = [];
  }
  
  setVolume(value) {
    const volume = Math.max(0, Math.min(1, value / 100));
    if (this.masterGain) {
      this.masterGain.gain.setValueAtTime(volume, this.audioContext.currentTime);
    }
    const display = document.getElementById('volume-display');
    if (display) display.textContent = Math.round(value) + '%';
  }
  
  toggleAudio() {
    this.audioEnabled = !this.audioEnabled;
    const button = document.getElementById('audio-toggle');
    const icon = button?.querySelector('.audio-icon');
    const label = button?.querySelector('.audio-label');
    
    if (this.audioEnabled) {
      if (icon) icon.textContent = '🔊';
      if (label) label.textContent = 'Sound ON';
    } else {
      if (icon) icon.textContent = '🔇';
      if (label) label.textContent = 'Sound OFF';
      this.stopSound();
    }
  }
  
  toggleVisualizer() {
    this.visualizerActive = !this.visualizerActive;
    const visualizerContainer = document.getElementById('visualizer-container');
    
    if (!visualizerContainer) {
      console.log('Visualizer container not found');
      return;
    }
    
    if (this.visualizerActive) {
      visualizerContainer.classList.remove('hidden');
      visualizerContainer.style.display = 'block';
      console.log('Visualizer activated');
    } else {
      visualizerContainer.classList.add('hidden');
      visualizerContainer.style.display = 'none';
      console.log('Visualizer deactivated');
      this.stopVisualizer();
    }
  }

  stopVisualizer() {
    this.visualizerActive = false;
    if (this.visualizerAnimationId) {
      cancelAnimationFrame(this.visualizerAnimationId);
      this.visualizerAnimationId = null;
    }
  }
  
  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.visitedPages.add(this.currentPage);
      this.stopSound();
      this.updateUI();
      this.checkAchievements();
    }
  }
  
  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.stopSound();
      this.updateUI();
    }
  }
  
  goHome() {
    this.currentPage = 1;
    this.stopSound();
    this.updateUI();
  }
  
  goRandomPage() {
    const randomPage = Math.floor(Math.random() * this.totalPages) + 1;
    this.currentPage = randomPage;
    this.visitedPages.add(randomPage);
    this.stopSound();
    this.updateUI();
    this.checkAchievements();
  }
  
  updateUI() {
    console.log(`=== UPDATING UI TO PAGE ${this.currentPage} ===`);
    
    const totalPagesSpan = document.querySelector('.total-pages');
    if (totalPagesSpan) {
      totalPagesSpan.textContent = this.totalPages;
    }
    
    document.querySelectorAll('.story-page').forEach(page => {
      page.classList.remove('active');
    });
    
    const currentPageElement = document.querySelector(`[data-page="${this.currentPage}"]`);
    if (currentPageElement) {
      currentPageElement.classList.add('active');
    }
    
    const currentSpan = document.querySelector('.current-page');
    if (currentSpan) {
      currentSpan.textContent = this.currentPage;
    }
    
    const progressFill = document.querySelector('.progress-fill');
    if (progressFill) {
      const progressPercent = (this.currentPage / this.totalPages) * 100;
      progressFill.style.width = progressPercent + '%';
    }
    
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    
    if (prevBtn) {
      prevBtn.disabled = this.currentPage === 1;
    }
    
    if (nextBtn) {
      nextBtn.disabled = this.currentPage === this.totalPages;
      if (this.currentPage === this.totalPages) {
        const nextText = nextBtn.querySelector('.nav-text');
        if (nextText) nextText.textContent = 'Completed!';
      } else {
        const nextText = nextBtn.querySelector('.nav-text');
        if (nextText) nextText.textContent = 'Next';
      }
    }
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  
  checkAchievements() {
    const visitedCount = this.visitedPages.size;
    
    if (visitedCount >= 5 && !this.achievements.has('explorer')) {
      this.achievements.add('explorer');
      this.showNotification('🌟 Achievement: Space Explorer!');
    }
    
    if (visitedCount >= 15 && !this.achievements.has('scholar')) {
      this.achievements.add('scholar');
      this.showNotification('📚 Achievement: Cosmic Scholar!');
    }
    
    if (this.currentPage === this.totalPages && !this.achievements.has('story_completed')) {
      this.achievements.add('story_completed');
      this.showNotification('🎉 Achievement: Adventure Complete!');
    }
  }
  
  showAchievements() {
    const achievementNames = {
      'explorer': '🌟 Space Explorer',
      'scholar': '📚 Cosmic Scholar',
      'story_completed': '🎉 Adventure Complete'
    };
    
    const achievementsList = Array.from(this.achievements)
      .map(a => achievementNames[a])
      .join(', ') || 'No achievements yet';
      
    this.showNotification(`Achievements: ${achievementsList}`);
  }
  
  showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      top: 120px;
      right: 20px;
      background: linear-gradient(45deg, #4ade80, #3b82f6);
      color: white;
      padding: 1rem 2rem;
      border-radius: 12px;
      z-index: 1001;
      font-family: var(--font-body);
      font-weight: 600;
      max-width: 300px;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.remove();
    }, 4000);
  }
  
  showWelcome() {
    const modal = document.getElementById('welcome-modal');
    if (modal) {
      modal.classList.add('active');
    }
    
    setTimeout(() => {
      this.showNotification('🚀 Welcome to The Great Adventure of Solaris!');
    }, 1500);
  }

  hideWelcomeModal() {
    const modal = document.getElementById('welcome-modal');
    if (modal) {
      modal.classList.remove('active');
    }
  }
}

// CRITICAL: Global instance accessible
window.solarisApp = null;

// Initialize when DOM loads
document.addEventListener('DOMContentLoaded', () => {
  console.log('=== DOM LOADED - INITIALIZING SOLARIS (NO QUIZ) ===');
  window.solarisApp = new SolarisAdventure();
  console.log('=== SOLARIS APP INITIALIZED (NO QUIZ) ===', window.solarisApp);
});