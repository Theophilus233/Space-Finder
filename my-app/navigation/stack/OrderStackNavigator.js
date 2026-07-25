import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { OrderScreen } from "../../screens/home";

const Stack = createNativeStackNavigator();

export default function OrderStackNavigator(){
    return <Stack.Navigator  screenOptions={{headerShown:false}}>
      <Stack.Screen name="Order" component={OrderScreen}/>
        
    </Stack.Navigator>
}