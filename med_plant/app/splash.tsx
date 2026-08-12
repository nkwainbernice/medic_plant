import { router } from "expo-router";
import React, { useEffect, useRef } from "react";
import {
  Animated,
  ImageBackground,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";


const SplashScreen = () => {

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(30)).current;
  const buttonScale = useRef(new Animated.Value(1)).current;


  useEffect(() => {

    const animation = Animated.parallel([

      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1400,
        useNativeDriver: true,
      }),

      Animated.timing(translateY, {
        toValue: 0,
        duration: 1400,
        useNativeDriver: true,
      }),

    ]);


    animation.start();


    return () => {
      animation.stop();
    };


  }, []);



  const handlePressIn = () => {

    Animated.spring(buttonScale, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();

  };


  const handlePressOut = () => {

    Animated.spring(buttonScale, {
      toValue: 1,
      useNativeDriver: true,
    }).start();

  };



  return (

    <>
      <StatusBar barStyle="light-content" />


      <ImageBackground
        source={require("../assets/images/splash-background.jpg")}
        style={styles.container}
        resizeMode="cover"
      >


        {/* Dark Overlay */}

        <View style={styles.overlay}>


          <Animated.View
            style={[
              styles.content,
              {
                opacity: fadeAnim,
                transform:[
                  {
                    translateY
                  }
                ]
              }
            ]}
          >


            <Text style={styles.title}>
              Medleaf
            </Text>



            <Text style={styles.subtitle}>
             discover botanical and traditional medicinal uses of plants .
            </Text>



            <Text style={styles.description}>
              Identify medicinal plants instantly using Artificial Intelligence
              and Computer Vision.
            </Text>



            {/* Modern Gradient Button */}

            <Animated.View
              style={{
                transform:[
                  {
                    scale: buttonScale
                  }
                ]
              }}
            >


              <Pressable

               onPress={() => router.push("./(/onboarding")}

                onPressIn={handlePressIn}

                onPressOut={handlePressOut}

              >


                <LinearGradient

                  colors={[
                    "#43A047",
                    "#2E7D32",
                    "#1B5E20"
                  ]}

                  start={{
                    x:0,
                    y:0
                  }}

                  end={{
                    x:1,
                    y:1
                  }}

                  style={styles.button}

                >


                  <Ionicons

                    name="leaf"

                    size={24}

                    color="white"

                    style={styles.icon}

                  />


                  <Text style={styles.buttonText}>
                    Get Started
                  </Text>


                </LinearGradient>


              </Pressable>


            </Animated.View>


          </Animated.View>



          <Text style={styles.footer}>
            Version 1.0
          </Text>


        </View>


      </ImageBackground>


    </>

  );

};


export default SplashScreen;



const styles = StyleSheet.create({


  container:{
    flex:1,
  },


  overlay:{

    flex:1,

    backgroundColor:"rgba(0,0,0,0.45)",

    justifyContent:"space-between",

    alignItems:"center",

    paddingVertical:60,

    paddingHorizontal:30,

  },


  content:{

    flex:1,

    justifyContent:"center",

    alignItems:"center",

  },


  title:{

    fontSize:40,

    fontWeight:"700",

    color:"#FFFFFF",

    textAlign:"center",

    letterSpacing:1,

  },


  subtitle:{

    marginTop:16,

    fontSize:20,

    fontWeight:"600",

    color:"#E8F5E9",

    textAlign:"center",

  },


  description:{

    marginTop:20,

    fontSize:16,

    color:"#F5F5F5",

    textAlign:"center",

    lineHeight:26,

    paddingHorizontal:10,

    marginBottom:40,

  },


  button:{

    width:220,

    height:58,

    borderRadius:30,

    flexDirection:"row",

    alignItems:"center",

    justifyContent:"center",

    elevation:8,

    shadowColor:"#000",

    shadowOffset:{
      width:0,
      height:5,
    },

    shadowOpacity:0.35,

    shadowRadius:8,

  },


  icon:{

    marginRight:12,

  },


  buttonText:{

    color:"#FFFFFF",

    fontSize:18,

    fontWeight:"700",

    letterSpacing:0.5,

  },


  footer:{

    color:"#FFFFFF",

    fontSize:14,

    opacity:0.8,

    letterSpacing:0.5,

  },


});