import { FlatList, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons'; // Added import for icon usage

// Move data organized by category
// Each move is an object with a name and an empty description (to be filled later)
const moveLibrary = {
  Transition: [
    { name: 'Cross Jab', description: 'A quick crossover combined with a jab step to shift the defender laterally and open up a driving lane.' },
    { name: 'In & Out', description: 'A deceptive dribble that mimics a crossover, used to freeze the defender and maintain the same hand.' },
    { name: 'Push Cross', description: 'A forward-driving crossover executed while sprinting, ideal for transition attacks.' },
    { name: 'Wrap Around', description: 'A behind-the-back dribble performed on the move to protect the ball and change direction.' },
    { name: 'Shammgod', description: 'A bait move where the ball is extended forward and quickly pulled back with the opposite hand to mislead the defender.' },
    { name: 'Double Between Spin', description: 'Two between-the-leg dribbles followed by a spin move, executed fluidly while advancing.' },
  ],
  Tempo: [
    { name: 'Delayed Explosion / Between', description: 'A pacing move where the player only move AFTER the ball has hits the floor.' },
    { name: 'Sub-Zero', description: 'A semi shot-fake paired with a negative step to lull the defender before driving.' },
    { name: 'Scissor Step', description: 'A hesitation with split-foot footwork resembling scissors, used to confuse and break rhythm.' },
    { name: 'Half Turn / Smitty', description: 'A baseline move using a half spin or shoulder fake to reverse direction and create separation.' },
    { name: 'Heel Drop', description: 'A subtle hesitation where the heel drops and weight shifts to bait the defender into reacting prematurely.' },
  ],
  '1 Dribble Size-Up': [
    { name: 'Lateral Glide', description: 'A side-to-side dribble with minimal movement, used to read the defender’s reaction before committing.' },
    { name: 'Hesi', description: 'A simple forward dribble used to test the defender while read and react according to their reactions.' },
    { name: 'Slow Between', description: 'A deliberate between-the-legs dribble executed while slowly walking up to and adding "shake" to throw them off.' },
  ],
  '2 Dribble Size-Up': [
    { name: 'Kyrie In&Out Cross', description: 'A smooth in-and-out dribble followed by a crossover, inspired by Kyrie Irving’s rhythm control.' },
    { name: 'Harden BTL Cross', description: 'A between-the-legs dribble into a crossover, often used to set up a stepback or drive, popularized by James Harden.' },
  ],
  '3 Dribble Size-Up': [
    { name: 'Cross Between BTB', description: 'A triple combo: crossover, between-the-legs, and behind-the-back, used to read defenders and reset rhythm.' },
  ],
  Isolation: [
    { name: 'A.I. Cross', description: 'Allen Iverson’s signature wide crossover with a drop step, designed to break ankles and create space.' },
    { name: 'Hardaway Cross', description: 'A between-the-legs to crossover combo that sells the drive before countering, made famous by Tim Hardaway.' },
    { name: 'In & Out Cross', description: 'An in-and-out dribble followed by a crossover, used to fake one direction and attack the other.' },
    { name: 'Double Cross', description: 'Two quick crossovers in succession to shake defenders and open up driving lanes.' },
    { name: 'Harden Float Stepback', description: 'A subtle stepback after a hesitation, used to create space for a jumper, often on-ball.' },
    { name: 'Steph BTL Wrap', description: 'A between-the-legs dribble into a wraparound move, used to shift defenders and maintain momentum.' },
    { name: 'Snatchbacks', description: 'A sudden stop and pullback dribble after a hard drive, used to create space for a jumper.' },
  ],
  'Triple Threats': [
    { name: 'Rip Through Drive', description: 'A quick rip-through motion from triple threat to initiate a drive past the defender’s hip.' },
    { name: 'Pound Stepback', description: 'A hard pound dribble followed by a stepback to create separation for a shot.' },
    { name: 'A.I. Air Cross', description: 'A jab-step into a floating crossover, mimicking Iverson’s signature move with added hang time.' },
    { name: 'Light Jab Drive', description: 'A subtle jab step to bait the defender before exploding into a drive.' },
    { name: 'Rocker Step', description: 'A rhythmic forward-backward motion to freeze the defender before attacking.' },
    { name: 'Lillard Between Stepback', description: 'A between-the-legs dribble into a quick stepback, inspired by Damian Lillard’s shot creation.' },
    { name: 'Delayed Between Explode', description: 'A slow between-the-legs movement followed by a sudden burst forward to catch the defender off guard.' },
    { name: 'Close Stance Explode (Smitty)', description: 'A compact stance move with a shoulder fake and explosive first step, often used near the baseline.' },
  ],
  Finishing: [
    { name: 'Euro Step', description: 'A two-step lateral move to evade defenders and finish around the rim.' },
    { name: 'Reverse Layup', description: 'A finish on the opposite side of the rim to avoid shot blockers.' },
    { name: 'Floaters', description: 'A soft, high-arcing shot released early to score over taller defenders in the lane.' },
    { name: 'Inside Hand Finish', description: 'A layup using the hand closest to the defender to shield the ball and finish through contact.' },
    { name: 'Two-Foot Power Finish', description: 'A strong finish off two feet, often used in traffic for balance and elevation.' },
  ],
  'Post-Up': [
    { name: 'Drop Step', description: 'A powerful pivot move to seal the defender and finish near the basket.' },
    { name: 'Up and Under', description: 'A pump fake followed by a step-through to get the defender in the air and finish cleanly.' },
    { name: 'Hook Shot', description: 'A one-handed sweeping shot using body positioning to shield the ball from the defender.' },
    { name: 'Face-Up Jab', description: 'A jab step from a face-up position to read the defender and initiate a drive or shot.' },
    { name: 'Spin Baseline', description: 'A quick spin move toward the baseline to beat the defender and finish at the rim.' },
  ],
};


// Descriptions for each category — shown at the top of the screen
const categoryDescriptions = {
  Transition:
    'Designed for attacking in motion, these moves emphasize speed and momentum to overwhelm or freeze defenders.',
  Tempo:
    'Built around dramatic pace changes — shifting from fast to slow to fast — to throw defenders off rhythm.',
  '1 Dribble Size-Up':
    'Quick, reactive combos using a single dribble to read the defender and create space with minimal movement.',
  '2 Dribble Size-Up':
    'Layered sequences using two dribbles to shift tempo, bait defenders, and open up scoring angles.',
  '3 Dribble Size-Up':
    'Extended combos that blend rhythm, deception, and control to break down defenders over multiple dribbles.',
  Isolation:
    'Moves designed for one-on-one situations, creating space or slashing lanes when given room to operate.',
  'Triple Threats':
    'Explosive options from a stationary stance — using jab steps, rips, and fakes to stay unpredictable and initiate attacks.',
  Finishing:
    'Techniques used to convert plays around the rim with creativity, control, and touch. Includes layups, floaters, and body control finishes.',
  'Post-Up':
    'Moves executed with your back to the basket, using footwork, strength, and fakes to create high-percentage scoring opportunities in the paint.',
};

export default function MoveDetailScreen({ route, navigation }) {
  // Extract the selected category from navigation parameters
  const { category } = route.params || {};

  // Get the list of moves for the selected category
  const moves = moveLibrary[category] || []; // Fallback to empty array if category is missing

  // Get the description for the selected category
  const description = categoryDescriptions[category] || 'No description available for this category.';

  return (
    <View style={styles.container}>
      {/* Display category title */}
      <Text style={styles.title}>{category || 'Unknown Category'}</Text>

      {/* Display category description */}
      <Text style={styles.description}>{description}</Text>

      {/* Render list of moves using FlatList */}
      <FlatList
        data={moves}
        keyExtractor={(item, index) => `${category}-${index}`} // Unique key per item
        renderItem={({ item }) => (
          <View style={styles.card}>
            {/* Navigate to move description screen */}
            <TouchableOpacity
              style={styles.cardContent}
              onPress={() => navigation.navigate('MoveDescription', { move: item })}
            >
              {/* Icon representing a basketball move */}
              <Ionicons name="basketball-outline" size={24} color="#007AFF" style={styles.cardIcon} />
              <Text style={styles.moveName}>{item.name}</Text>
            </TouchableOpacity>

            {/* Save to Bag button */}
            <TouchableOpacity
              style={styles.saveButton}
              onPress={() =>
                navigation.navigate('MainTabs', {
                  screen: 'Bag', // Targets the Bag tab inside TabNavigator
                  params: { moveToAdd: item }, // Passes move to BagScreen
                })
              }
            >
              <Text style={styles.saveButtonText}>Save to Bag</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No moves listed yet for this category.
          </Text>
        }
      />
    </View>
  );
}

// Styles for layout and visuals
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20, // Adds spacing around content
    backgroundColor: '#fff', // White background for clean look
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10, // Space below title
    color: '#222',
  },
  description: {
    fontSize: 16,
    color: '#666', // Medium gray for subtle emphasis
    marginBottom: 16,
    lineHeight: 22, // Improves readability
  },
  card: {
    padding: 15,
    marginBottom: 12,
    backgroundColor: '#f0f0f0', // Light gray card background
    borderRadius: 8, // Rounded corners
  },
  cardContent: {
    flexDirection: 'row', // Align icon and text horizontally
    alignItems: 'center',
    marginBottom: 8,
  },
  cardIcon: {
    marginRight: 12, // Space between icon and move name
  },
  moveName: {
    fontSize: 18,
    fontWeight: '600', // Slightly bolder for emphasis
    color: '#000',
  },
  saveButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#007AFF',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  emptyText: {
    fontSize: 16,
    color: '#888', // Lighter gray for empty state
    marginTop: 20,
    textAlign: 'center',
  },
});
