import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeTabsNavigator from "../tabs/HomTabsNavigator";
const Stack = createNativeStackNavigator();

export default function SharedStackNavigator(){
    return <Stack.Navigator initialRouteName="HomeTabs" screenOptions={{headerShown:false}}>
        <Stack.Screen name="HomeTabs" component={HomeTabsNavigator} />
        
    </Stack.Navigator>
}