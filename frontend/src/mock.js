// Mock data for robotics portfolio

export const projects = [
  {
    id: '1',
    title: 'Autonomous Line Following Robot',
    category: 'Arduino',
    description: 'Arduino-based robot that follows black lines using IR sensors with PID control algorithm for smooth navigation.',
    image: 'https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?w=800&q=80',
    date: '2024-01-15',
    tags: ['Arduino', 'Motors', 'Sensors', 'PID'],
    featured: true,
    github: 'https://github.com',
    codeSnippet: `void loop() {
  int leftSensor = digitalRead(LEFT_SENSOR);
  int rightSensor = digitalRead(RIGHT_SENSOR);
  
  if(leftSensor == LOW && rightSensor == LOW) {
    moveForward();
  } else if(leftSensor == HIGH) {
    turnLeft();
  } else if(rightSensor == HIGH) {
    turnRight();
  }
}`
  },
  {
    id: '2',
    title: 'IoT Weather Station',
    category: 'ESP32',
    description: 'ESP32-powered weather monitoring system with DHT22 sensor, real-time data logging to cloud, and web dashboard.',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80',
    date: '2024-02-20',
    tags: ['ESP32', 'IoT', 'Sensors', 'WiFi'],
    featured: true,
    github: 'https://github.com'
  },
  {
    id: '3',
    title: 'Robotic Arm with Servo Control',
    category: 'Arduino',
    description: '4-DOF robotic arm controlled via Arduino with inverse kinematics for precise object manipulation and picking.',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80',
    date: '2024-03-10',
    tags: ['Arduino', 'Servo', 'Kinematics'],
    featured: false,
    github: 'https://github.com'
  },
  {
    id: '4',
    title: 'Smart Home Automation',
    category: 'Raspberry Pi',
    description: 'Raspberry Pi-based home automation with relay control, voice commands, and mobile app integration.',
    image: 'https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?w=800&q=80',
    date: '2024-04-05',
    tags: ['Raspberry Pi', 'IoT', 'Automation'],
    featured: false,
    github: 'https://github.com'
  },
  {
    id: '5',
    title: 'Obstacle Avoiding Robot',
    category: 'Arduino',
    description: 'Ultrasonic sensor-based robot that detects and avoids obstacles autonomously using real-time distance measurement.',
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&q=80',
    date: '2024-05-12',
    tags: ['Arduino', 'Ultrasonic', 'Autonomous'],
    featured: false,
    github: 'https://github.com'
  },
  {
    id: '6',
    title: 'MQTT Smart Garden',
    category: 'ESP32',
    description: 'Automated garden watering system with soil moisture monitoring and MQTT protocol for remote control.',
    image: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=800&q=80',
    date: '2024-06-18',
    tags: ['ESP32', 'MQTT', 'Automation'],
    featured: false,
    github: 'https://github.com'
  }
];

export const articles = [
  {
    id: '1',
    title: 'Getting Started with Arduino: A Complete Beginner Guide',
    excerpt: 'Learn the basics of Arduino programming, from setup to your first project. Covers IDE installation, basic syntax, and LED blinking.',
    content: 'Full article content here...',
    category: 'Tutorial',
    date: '2024-06-01',
    readTime: '8 min',
    image: 'https://images.unsplash.com/photo-1553406830-ef2513450d76?w=800&q=80',
    tags: ['Arduino', 'Beginner', 'Tutorial']
  },
  {
    id: '2',
    title: 'Understanding PID Control for Robotics',
    excerpt: 'Deep dive into PID algorithms and how to implement them for smooth robot movement and precise control systems.',
    content: 'Full article content here...',
    category: 'Technical',
    date: '2024-05-20',
    readTime: '12 min',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
    tags: ['PID', 'Control', 'Advanced']
  },
  {
    id: '3',
    title: 'ESP32 vs Arduino: Which One Should You Choose?',
    excerpt: 'Comprehensive comparison of ESP32 and Arduino boards, covering specs, use cases, and project recommendations.',
    content: 'Full article content here...',
    category: 'Guide',
    date: '2024-05-10',
    readTime: '6 min',
    image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800&q=80',
    tags: ['ESP32', 'Arduino', 'Comparison']
  },
  {
    id: '4',
    title: 'Building Reliable Power Systems for Mobile Robots',
    excerpt: 'Essential guide to power management, battery selection, and voltage regulation for autonomous robots.',
    content: 'Full article content here...',
    category: 'Technical',
    date: '2024-04-28',
    readTime: '10 min',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80',
    tags: ['Power', 'Battery', 'Hardware']
  }
];

export const categories = [
  { id: 'all', name: 'All Projects', count: 6 },
  { id: 'Arduino', name: 'Arduino', count: 3 },
  { id: 'ESP32', name: 'ESP32', count: 2 },
  { id: 'Raspberry Pi', name: 'Raspberry Pi', count: 1 }
];

export const stats = {
  totalProjects: 12,
  totalArticles: 24,
  yearsExperience: 3
};