import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { MessageScreen } from "../../screens/home";

const Stack = createNativeStackNavigator();

export default function MessageStackNavigator(){
    return <Stack.Navigator  screenOptions={{headerShown:false}}>
      
        <Stack.Screen name="Message" component={MessageScreen}/>
    </Stack.Navigator>
}