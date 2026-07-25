import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { ExploreScreen } from "../../screens/home";

const Stack = createNativeStackNavigator();

export default function ExploreStackNavigator(){
    return <Stack.Navigator  screenOptions={{headerShown:false}}>
      <Stack.Screen name="Explore" component={ExploreScreen}/>
        
    </Stack.Navigator>
}