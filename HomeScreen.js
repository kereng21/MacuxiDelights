import { useState } from 'react';
import { Image, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import styles from './HomeScreenStyles';


export default function HomeScreen({ navigation }) {
  const [selectedCategory, setSelectedCategory] = useState('Starters');

  const categories = ['All', 'Starters', 'Mains', 'Desserts', 'Drinks', 'Specials'];

  const menuItems = [
    { name: 'Fried Cassava', 
      price: '$600', 
      category: 'Starters', 
      image: require('./assets/images/cassava.jpg') },
    
      { name: 'Pepperpot', 
      price: '$2000', 
      category: 'Mains', 
      image: require('./assets/images/pepperpot.jpg') },
   
      { name: 'Tuma Pot', 
      price: '$1500', 
      category: 'Mains', 
      image: require('./assets/images/tuma.jpg') },
   
      { name: 'Fried Rice & Fried Chicken', 
      price: '$1200', 
      category: 'Mains', 
      image: require('./assets/images/friedrice.jpg') },
    
      { name: 'Fried Chicken & Farine', 
      price: '$500.00', 
      category: 'Mains', 
      image: require('./assets/images/chickenfarine.jpg') },
   
      { name: 'Cassava Ice Cream', 
      price: '$400', 
      category: 'Desserts', 
      image: require('./assets/images/cassavaicecream.jpg') },
    
      { name: 'Quenches', 
      price: '$200', 
      category: 'Desserts', 
      image: require('./assets/images/quenches.jpg') },
    
      { name: 'Brownies', 
      price: '$200', 
      category: 'Desserts', 
      image: require('./assets/images/brownies.jpg') },
   
      { name: 'Cassava Cake', 
      price: '$500', 
      category: 'Desserts', 
      image: require('./assets/images/cassavacake.jpg') },
    
      { name: 'Chocolate & Vanilla Cake', 
      price: '$500', 
      category: 'Desserts', 
      image: require('./assets/images/chocovanillacake.jpg') },
   
      { name: 'Water', 
      price: '$200', 
      category: 'Drinks', 
      image: require('./assets/images/water.jpg') },
    
      { name: 'Coke', 
      price: '$300', 
      category: 'Drinks', 
      image: require('./assets/images/coke.jpg') },
    
      { name: 'Icee', 
      price: '$200', 
      category: 'Drinks', 
      image: require('./assets/images/icee.jpg') },
    
      { name: 'Parakari', 
      price: '$500', 
      category: 'Drinks', 
      image: require('./assets/images/parakari.jpg') },
    
      { name: 'Local Juices', 
      price: '$300', 
      category: 'Drinks', 
      image: require('./assets/images/juices.jpg') },
    
      { name: 'Labba Tuma', 
      price: '$3000.00', 
      category: 'Specials', 
      image: require('./assets/images/labba.jpg') },
    
      { name: 'Watrish Tuma', 
      price: '$3000.00', 
      category: 'Specials', 
      image: require('./assets/images/watrish.jpg') },
    
      { name: 'Roast Tambaqui, Farine & Fried Rice', 
      price: '$3000.00', category: 'Specials', 
      image: require('./assets/images/tambaqui.jpg') },
  ];

  return (
    <ScrollView>
      <View style={styles.heroContainer}>
        <View style={styles.heroTextContainer}>
          <Text style={styles.heroTitle}>
            Macuxi <Text style={{ color: '#fbbf24' }}>Delights</Text>
          </Text>
          <Text style={styles.heroLocation}>📍Lethem, Rupununi Road 416</Text>
          <Text style={styles.heroDescription}>
            We are a family-owned Indigenous restaurant, focused on traditional Macuxi recipes with a local twist.
          </Text>

          <TouchableOpacity style={styles.profileButton} onPress={() => navigation.navigate('Profile')}>
            <Text style={styles.profileButtonText}>Go to Profile →</Text>
          </TouchableOpacity>
        </View>

        <Image source={require('./assets/images/user.jpg')} style={styles.heroImage} />
      </View>

     
     
      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Search dishes..."
          style={styles.searchInput}
          placeholderTextColor="#888"
        />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categories}>
        {categories.map((cat, idx) => (
          <Text
            key={idx}
            style={[styles.category, cat === selectedCategory && styles.activeCategory]}
            onPress={() => setSelectedCategory(cat)}
          >
            {cat}
          </Text>
        ))}
      </ScrollView>

      <View style={styles.menu}>
        <Text style={styles.menuTitle}>Menu</Text>
        {menuItems
          .filter(item => selectedCategory === 'All' || item.category === selectedCategory)
          .map((item, idx) => (
            <View key={idx} style={styles.menuItem}>
              <Image source={item.image} style={styles.menuImage} />
              <View style={styles.menuText}>
                <Text style={styles.dishName}>{item.name}</Text>
                <Text style={styles.dishPrice}>{item.price}</Text>
              </View>
            </View>
          ))}
      </View>
    </ScrollView>
  );
}




