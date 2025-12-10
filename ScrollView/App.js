import { StatusBar } from 'expo-status-bar';
import React, { useRef, useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Dimensions } from 'react-native';

export default function App() {
  const mainScrollRef = useRef(null);
  const [halfs2Y, setHalfs2Y] = useState(0);
  const [halfs2Height, setHalfs2Height] = useState(0);
  const [halfsContainerY, setHalfsContainerY] = useState(0);
  return (
       <View style={styles.root}>

        <View style={styles.topContainer}>
            <View style={styles.rowContainer}>
               <ScrollView horizontal={true} nestedScrollEnabled = {true} > 
              <TouchableOpacity activeOpacity={0.8} onPress={() => {
                  if (!mainScrollRef.current) return;
                  mainScrollRef.current.scrollTo({ y: halfsContainerY, animated: true });
                }}>
                <View style={styles.row1}><Text style={styles.whiteText}>Section 1</Text></View>
              </TouchableOpacity>
              <View style={styles.row2}><Text style={styles.blackText}>Section 2</Text></View>
              <View style={styles.row3}><Text style={styles.blackText}>Section 3</Text></View>
              <View style={styles.row4}><Text style={styles.blackText}>Section 4</Text></View>
              <View style={styles.row5}><Text style={styles.whiteText}>Section 5</Text></View>
              <View style={styles.row6}><Text style={styles.blackText}>Section 6</Text></View>
              <View style={styles.row7}><Text style={styles.blackText}>Section 7</Text></View>
              <View style={styles.row8}><Text style={styles.blackText}>Section 8</Text></View>
              <View style={styles.row9}><Text style={styles.whiteText}>Section 9</Text></View>
              <View style={styles.row10}><Text style={styles.blackText}>Section 10</Text></View>
               </ScrollView>
            </View>
        </View>

        <View style={styles.root2}>
          <ScrollView ref={mainScrollRef} horizontal={false} nestedScrollEnabled = {true} contentContainerStyle={{ height: 2400}}> 
            <View style={styles.introductory}><Text style={styles.introductoryText}> Introductory</Text></View>
            {/* Halfs */}
            <View style={styles.halfsContainer} onLayout={(e) => setHalfsContainerY(e.nativeEvent.layout.y)}>
              <View style={styles.halfs2}
                onLayout={(e) => {setHalfs2Y(e.nativeEvent.layout.y); 
                  setHalfs2Height(e.nativeEvent.layout.height);
                }}>
                <Text style={styles.whiteText}>Halfs</Text>
              </View>
              <View style={styles.halfs}>
                <ScrollView horizontal={false} nestedScrollEnabled = {true} > 
                <Text style={styles.blackText}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</Text>
                </ScrollView>
                </View>
              </View>

            {/* Thirds */}
            <View style={styles.thirdsContainer}>
              <View style={styles.thirds}><Text style={styles.blackText}>Thirds</Text></View>
              <View style={styles.thirds2}><Text style={styles.blackText}>Thirds</Text></View>
              <View style={styles.thirds3}><Text style={styles.blackText}>Thirds</Text></View>
            </View>
            {/* Fourths */}
            <View style={styles.fourthsContainer}>
              <View style={styles.fourths}><Text style={styles.blackText}>Fourth</Text></View>
              <View style={styles.fourths2}><Text style={styles.blackText}>Fourth</Text></View>
              <View style={styles.fourths3}><Text style={styles.blackText}>Fourth</Text></View>
              <View style={styles.fourths4}><Text style={styles.blackText}>Fourth</Text></View>
            </View>

            {/* Fifths */}
            <View style={styles.fifthsContainer}>
              <View style={styles.fifths}><Text style={styles.blackText}>Fifths</Text></View>
              <View style={styles.fifths2}><Text style={styles.blackText}>Fifths</Text></View>
              <View style={styles.fifths3}><Text style={styles.blackText}>Fifths</Text></View>
              <View style={styles.fifths4}><Text style={styles.blackText}>Fifths</Text></View>
              <View style={styles.fifths5}><Text style={styles.blackText}>Fifths</Text></View>
            </View>

          </ScrollView>
        </View>

           <View style={styles.footer}><Text>Footer</Text></View>
           
        </View>
  );
}

const styles = StyleSheet.create({
   root: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: '#fff',
  },
  root2: {
    flex: 1, 

// Top scroll styles

  },
  rowContainer: {
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    height: '100%',
    width: '100%',
  },
  row1: {
    textAlignVertical: 'center',
    width: 150,
    height: '100%',
    backgroundColor: 'black',
  },
  row2: {
    width: 150,
    height: '100%',
    backgroundColor: 'grey',
  },
  row3: {
    width: 150,
    height: '100%',
    backgroundColor: 'pink',
  },
  row4: {
    width: 150,
    height: '100%',
    backgroundColor: 'green',
  },
   row5: {
    textAlignVertical: 'center',
    width: 150,
    height: '100%',
    backgroundColor: 'black',
  },

  row6: {
    width: 150,
    height: '100%',
    backgroundColor: 'grey',
  },
  row7: {
    width: 150,
    height: '100%',
    backgroundColor: 'pink',
  },
  row8: {
    width: 150,
    height: '100%',
    backgroundColor: 'green',
  },
   row9: {
    textAlignVertical: 'center',
    width: 150,
    height: '100%',
    backgroundColor: 'black',
  },

  row10: {
    width: 150,
    height: '100%',
    backgroundColor: 'grey',
  },

// Inner scroll styles

  introductory: {
    height: 500,
    backgroundColor: 'blue',
  },

// Halfs styles

  halfsContainer: {
    height: 500,
    width: '100%',
    flexDirection: 'row',
  },
    halfs: {
      height: 500,
      width: '50%',
      backgroundColor: 'orange',
    },
    halfs2: {
      height: 500,
      width: '50%',
      backgroundColor: 'purple',
    },

  // Thirds styles

  thirdsContainer: {
    height: 500,
    width: '100%',
    flexDirection: 'row',
  },
    thirds: {
      height: 500,
      width: '33.33%',
      backgroundColor: 'pink',
    },
    thirds2: {
      height: 500,
      width: '33.33%',
      backgroundColor: 'brown',
    },
    thirds3: {
      height: 500,
      width: '33.33%',
      backgroundColor: 'red',
    },

// Fourths styles

fourthsContainer: {
    height: 500,
    width: '100%',
    flexDirection: 'row',
  },
    fourths: {
      height: 500,
      width: '25%',
      backgroundColor: 'pink',
    },
    fourths2: {
      height: 500,
      width: '25%',
      backgroundColor: 'brown',
    },
    fourths3: {
      height: 500,
      width: '25%',
      backgroundColor: 'red',
    },
    fourths4: {
      height: 500,
      width: '25%',
      backgroundColor: '#ffff00',
    },

// Fifths styles

fifthsContainer: {
    height: 500,
    width: '100%',
    flexDirection: 'row',
  },
    fifths: {
      height: 500,
      width: '20%',
      backgroundColor: 'pink',
    },
    fifths2: {
      height: 500,
      width: '20%',
      backgroundColor: 'brown',
    },
    fifths3: {
      height: 500,
      width: '20%',
      backgroundColor: 'red',
    },
    fifths4: {
      height: 500,
      width: '20%',
      backgroundColor: '#ffff00',
    },
    fifths5: {
      height: 500,
      width: '20%',
      backgroundColor: '#00ffff',
    },

  topContainer: {
    color: 'yellow',
    justifyContent: 'center',
    height: 200,
    alignItems: 'center',
    alignContent: 'center',
  },
  footer:{
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'red',
    height: 100,
  },
  footerText:{ 
    fontSize: 20,
    color: 'white',
    textAlignVertical: 'center',
    height: '100%',
  },
  introductoryText:{ 
    fontSize: 30,
    fontWeight: 'bold',
    color: 'white',
    textAlignVertical: 'center',
    textAlign: 'center',
    height: '100%',
  },
  whiteText: {
    fontWeight: 'bold',
    fontSize: 20,
    color: 'white',
    textAlign: 'center',
    textAlignVertical: 'center',
    height: '100%',
  },
  blackText: {
    fontWeight: 'bold',
    fontSize: 20,
    color: 'black',
    textAlign: 'center',
    textAlignVertical: 'center',
    height: '100%',
  }
});
