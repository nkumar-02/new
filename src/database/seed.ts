import * as mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/iswarya-hospital';

async function seedDatabase() {
  let connection;
  try {
    connection = await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Get the database instance
    const db = connection.connection.db;

    // Sample Doctors Data
    const doctors = [
      {
        name: 'Dr. Muthukumaran',
        specialty: 'Cardiology',
        image: 'https://images.unsplash.com/photo-1612349317453-3ad32c78e8b1?w=400&h=400&fit=crop',
        bio: 'Highly experienced cardiologist with over 20 years of expertise in cardiac care and interventional cardiology.',
        experience: 20,
        qualifications: ['MBBS', 'MD (Cardiology)', 'DM (Interventional Cardiology)'],
        slug: 'dr-muthukumaran',
        expertise: ['Coronary Angiography', 'Angioplasty', 'Echocardiography', 'Cardiac Surgery'],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Dr. Vivek A N',
        specialty: 'Orthopedics',
        image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=400&fit=crop',
        bio: 'Specialist in orthopedic surgery with extensive experience in joint replacement and sports medicine.',
        experience: 18,
        qualifications: ['MBBS', 'MS (Orthopedics)', 'Fellowship in Joint Replacement'],
        slug: 'dr-vivek-a-n',
        expertise: ['Joint Replacement', 'Arthroscopy', 'Fracture Management', 'Sports Medicine'],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Dr. Pavithra Thamizharasan',
        specialty: 'Neurology',
        image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop',
        bio: 'Renowned neurologist specializing in stroke management and neurological disorders with 15+ years of experience.',
        experience: 15,
        qualifications: ['MBBS', 'MD (Neurology)', 'DM (Neurology)'],
        slug: 'dr-pavithra-thamizharasan',
        expertise: ['Stroke Management', 'Epilepsy', 'Migraine', 'Parkinson\'s Disease'],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Dr. Rajesh Kumar',
        specialty: 'Oncology',
        image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop',
        bio: 'Medical oncologist with expertise in cancer treatment and chemotherapy protocols.',
        experience: 17,
        qualifications: ['MBBS', 'DM (Oncology)', 'Fellowship in Cancer Research'],
        slug: 'dr-rajesh-kumar',
        expertise: ['Chemotherapy', 'Immunotherapy', 'Cancer Diagnosis', 'Treatment Planning'],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Dr. Priya Sharma',
        specialty: 'Pediatrics',
        image: 'https://images.unsplash.com/photo-1559839734335-efb0c4d0eccc?w=400&h=400&fit=crop',
        bio: 'Pediatrician dedicated to providing comprehensive care for children with compassion and expertise.',
        experience: 12,
        qualifications: ['MBBS', 'DCH', 'MD (Pediatrics)'],
        slug: 'dr-priya-sharma',
        expertise: ['Child Development', 'Vaccination', 'Pediatric Surgery', 'Neonatal Care'],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    // Sample Treatments Data
    const treatments = [
      {
        name: 'Cardiac Surgery',
        description: 'Advanced surgical interventions for heart diseases and conditions.',
        image: 'https://images.unsplash.com/photo-1576091160550-112173f7f869?w=600&h=400&fit=crop',
        slug: 'cardiac-surgery',
        category: 'Cardiology',
        overview: 'Our cardiac surgery team performs complex procedures including bypass surgery, valve replacement, and transplantation.',
        procedures: ['CABG', 'Valve Replacement', 'Heart Transplant', 'Angioplasty'],
        relatedTreatments: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Joint Replacement',
        description: 'Surgical replacement of damaged joints for improved mobility and quality of life.',
        image: 'https://images.unsplash.com/photo-1576091160550-2173c9f0f3c7?w=600&h=400&fit=crop',
        slug: 'joint-replacement',
        category: 'Orthopedics',
        overview: 'State-of-the-art joint replacement procedures using the latest surgical techniques and implants.',
        procedures: ['Knee Replacement', 'Hip Replacement', 'Shoulder Replacement', 'Revision Surgery'],
        relatedTreatments: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Cancer Treatment',
        description: 'Comprehensive cancer care including chemotherapy, radiation, and surgical oncology.',
        image: 'https://images.unsplash.com/photo-1579154204601-01d5bf63fe8f?w=600&h=400&fit=crop',
        slug: 'cancer-treatment',
        category: 'Oncology',
        overview: 'Multi-disciplinary approach to cancer treatment with the latest therapies and supportive care.',
        procedures: ['Chemotherapy', 'Radiation Therapy', 'Immunotherapy', 'Surgical Oncology'],
        relatedTreatments: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Stroke Management',
        description: 'Rapid response and specialized treatment for stroke patients to minimize brain damage.',
        image: 'https://images.unsplash.com/photo-1576091160726-112696e3e7ca?w=600&h=400&fit=crop',
        slug: 'stroke-management',
        category: 'Neurology',
        overview: 'Our dedicated stroke team provides 24/7 emergency care with advanced imaging and treatment options.',
        procedures: ['Thrombolysis', 'Thrombectomy', 'Rehabilitation', 'Prevention Programs'],
        relatedTreatments: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    // Sample Services Data
    const services = [
      {
        name: 'Doctor Consultations',
        description: 'Expert consultation with experienced medical professionals for your health concerns.',
        image: 'https://images.unsplash.com/photo-1631217314830-cdc91bfb2f7f?w=600&h=400&fit=crop',
        slug: 'doctor-consultations',
        icon: 'fa-stethoscope',
        details: ['Online & Offline Consultations', 'Follow-up Care', 'Prescription Management', 'Health Advice'],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Laboratory Tests',
        description: 'Advanced diagnostic lab services with quick and accurate results.',
        image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde3f?w=600&h=400&fit=crop',
        slug: 'lab-services',
        icon: 'fa-microscope',
        details: ['Blood Tests', 'Pathology Services', 'COVID Testing', 'Home Sample Collection'],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Imaging Services',
        description: 'High-resolution imaging with CT, MRI, and ultrasound equipment.',
        image: 'https://images.unsplash.com/photo-1576091160500-112173f7f873?w=600&h=400&fit=crop',
        slug: 'imaging-services',
        icon: 'fa-x-ray',
        details: ['CT Scan', 'MRI Services', 'Ultrasound', '3D Imaging'],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Vaccination Services',
        description: 'Complete immunization programs for all age groups with WHO-approved vaccines.',
        image: 'https://images.unsplash.com/photo-1631217314830-cdc91bfb2f7f?w=600&h=400&fit=crop',
        slug: 'vaccination-services',
        icon: 'fa-syringe',
        details: ['Routine Vaccinations', 'Travel Vaccines', 'COVID Vaccination', 'Vaccine Counseling'],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    // Sample Blog Posts Data
    const blogPosts = [
      {
        title: 'Understanding Cardiac Health: Prevention and Treatment',
        content: '<h2>Introduction to Cardiac Health</h2><p>Your heart is one of the most vital organs in your body. It pumps blood throughout your entire body, delivering oxygen and nutrients to all your cells. Taking care of your cardiac health is crucial for a long and healthy life.</p><h2>Common Heart Conditions</h2><p>Heart disease remains one of the leading causes of death worldwide. Common conditions include hypertension, coronary artery disease, and heart failure. Regular check-ups and preventive measures can help detect and manage these conditions early.</p><h2>Prevention Tips</h2><ul><li>Maintain a healthy diet rich in fruits and vegetables</li><li>Exercise regularly for at least 30 minutes daily</li><li>Avoid smoking and excessive alcohol</li><li>Manage stress through meditation and relaxation</li><li>Keep your blood pressure and cholesterol in check</li></ul><h2>Treatment Options</h2><p>Modern medical science offers various treatment options including medications, lifestyle changes, and surgical interventions. Consult with our cardiologists to find the best approach for your specific condition.</p>',
        excerpt: 'Learn about heart health, prevention strategies, and modern treatment options available at Iswarya Hospital.',
        image: 'https://images.unsplash.com/photo-1576091160550-112173f7f869?w=600&h=400&fit=crop',
        slug: 'cardiac-health-prevention-treatment',
        author: 'Dr. Muthukumaran',
        category: 'Cardiology',
        publishedAt: new Date('2024-01-15'),
        tags: ['Heart', 'Prevention', 'Cardiology', 'Health'],
        createdAt: new Date('2024-01-15'),
        updatedAt: new Date('2024-01-15'),
      },
      {
        title: 'Orthopedic Surgery: When Do You Need It?',
        content: '<h2>What is Orthopedic Surgery?</h2><p>Orthopedic surgery deals with the diagnosis, treatment, and rehabilitation of injuries and diseases of the musculoskeletal system, which includes bones, joints, ligaments, tendons, and muscles.</p><h2>Common Reasons for Surgery</h2><p>Many patients benefit from orthopedic surgery for conditions like fractures, arthritis, and soft tissue injuries. Our experienced surgeons use the latest techniques to ensure optimal outcomes.</p><h2>Recovery Process</h2><p>Recovery from orthopedic surgery varies depending on the procedure. Physical therapy and rehabilitation are crucial components of the healing process. Our team provides comprehensive post-operative care.</p><h2>When to Seek Help</h2><p>If you\'re experiencing persistent joint pain, reduced mobility, or difficulty performing daily activities, it\'s time to consult an orthopedist. Early intervention can prevent further complications.</p>',
        excerpt: 'Discover when orthopedic surgery may be necessary and what to expect during recovery.',
        image: 'https://images.unsplash.com/photo-1631217314830-cdc91bfb2f7f?w=600&h=400&fit=crop',
        slug: 'orthopedic-surgery-when-needed',
        author: 'Dr. Vivek A N',
        category: 'Orthopedics',
        publishedAt: new Date('2024-01-20'),
        tags: ['Surgery', 'Orthopedics', 'Joints', 'Recovery'],
        createdAt: new Date('2024-01-20'),
        updatedAt: new Date('2024-01-20'),
      },
      {
        title: 'Neurological Disorders: Early Signs and Treatment',
        content: '<h2>Understanding Neurological Disorders</h2><p>The nervous system is incredibly complex, and disorders can manifest in various ways. Early detection and treatment can significantly improve outcomes and quality of life.</p><h2>Common Neurological Conditions</h2><p>Conditions like Parkinson\'s disease, Alzheimer\'s, epilepsy, and stroke are among the most common neurological disorders. Each requires specialized care and management.</p><h2>Warning Signs</h2><p>Be alert to symptoms such as frequent headaches, dizziness, memory loss, tremors, or difficulty with coordination. These could indicate the need for neurological evaluation.</p><h2>Treatment Approaches</h2><p>Treatment may include medications, therapy, lifestyle modifications, or in some cases, surgery. Our neurology team develops personalized treatment plans for each patient.</p>',
        excerpt: 'Learn about neurological disorders, their warning signs, and available treatment options.',
        image: 'https://images.unsplash.com/photo-1579154204601-01d5bf63fe8f?w=600&h=400&fit=crop',
        slug: 'neurological-disorders-signs-treatment',
        author: 'Dr. Pavithra Thamizharasan',
        category: 'Neurology',
        publishedAt: new Date('2024-01-25'),
        tags: ['Neurology', 'Brain Health', 'Disorders', 'Treatment'],
        createdAt: new Date('2024-01-25'),
        updatedAt: new Date('2024-01-25'),
      },
      {
        title: 'Cancer Care: Comprehensive Treatment Approach',
        content: '<h2>Understanding Cancer</h2><p>Cancer is a complex disease that requires a multidisciplinary approach to treatment. At Iswarya Hospital, we combine the latest therapies with compassionate care.</p><h2>Treatment Modalities</h2><p>Modern cancer treatment includes chemotherapy, radiation therapy, immunotherapy, and surgical oncology. The choice of treatment depends on the type, stage, and individual patient factors.</p><h2>Support Services</h2><p>Beyond medical treatment, our hospital provides psychological support, nutritional counseling, and rehabilitation services to help patients through their journey.</p><h2>Success Stories</h2><p>Many of our patients have achieved remission and returned to normal, healthy lives. Your recovery is our mission, and we are committed to providing the best care possible.</p>',
        excerpt: 'Explore comprehensive cancer care options and support services available at our hospital.',
        image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde3f?w=600&h=400&fit=crop',
        slug: 'cancer-care-comprehensive-approach',
        author: 'Dr. Rajesh Kumar',
        category: 'Oncology',
        publishedAt: new Date('2024-02-01'),
        tags: ['Cancer', 'Treatment', 'Oncology', 'Health'],
        createdAt: new Date('2024-02-01'),
        updatedAt: new Date('2024-02-01'),
      },
      {
        title: 'Pediatric Care: Ensuring Your Child\'s Health',
        content: '<h2>The Importance of Pediatric Care</h2><p>Children have unique healthcare needs that require specialized attention and compassion. Our pediatric team is trained to provide the best care for your little ones.</p><h2>Preventive Health</h2><p>Regular check-ups, vaccinations, and screenings are essential for your child\'s healthy development. We follow international guidelines to ensure optimal health outcomes.</p><h2>Common Pediatric Concerns</h2><p>From infections to developmental concerns, we address a wide range of issues that affect children\'s health and well-being.</p><h2>Parent Education</h2><p>We believe in empowering parents with knowledge about child health, nutrition, and development. Education is a key component of our pediatric care.</p>',
        excerpt: 'Comprehensive pediatric care services ensuring your child\'s healthy growth and development.',
        image: 'https://images.unsplash.com/photo-1576091160550-112173f7f869?w=600&h=400&fit=crop',
        slug: 'pediatric-care-child-health',
        author: 'Dr. Priya Sharma',
        category: 'Pediatrics',
        publishedAt: new Date('2024-02-05'),
        tags: ['Pediatrics', 'Children', 'Health', 'Growth'],
        createdAt: new Date('2024-02-05'),
        updatedAt: new Date('2024-02-05'),
      },
    ];

    // Clear existing collections and seed data
    const doctorsCollection = db.collection('doctors');
    const treatmentsCollection = db.collection('treatments');
    const servicesCollection = db.collection('services');
    const blogpostsCollection = db.collection('blogposts');

    await doctorsCollection.deleteMany({});
    await treatmentsCollection.deleteMany({});
    await servicesCollection.deleteMany({});
    await blogpostsCollection.deleteMany({});

    // Insert sample data
    await doctorsCollection.insertMany(doctors);
    console.log(`✓ Seeded ${doctors.length} doctors`);

    await treatmentsCollection.insertMany(treatments);
    console.log(`✓ Seeded ${treatments.length} treatments`);

    await servicesCollection.insertMany(services);
    console.log(`✓ Seeded ${services.length} services`);

    await blogpostsCollection.insertMany(blogPosts);
    console.log(`✓ Seeded ${blogPosts.length} blog posts`);

    console.log('\n✅ Database seeding completed successfully!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

seedDatabase();
