import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { ProfileScreen } from "../../screens/home";

const Stack = createNativeStackNavigator();

export default function ProfileStackNavigator(){
    return <Stack.Navigator  screenOptions={{headerShown:false}}>
       <Stack.Screen name="Profile" component={ProfileScreen}/>
        
    </Stack.Navigator>
}