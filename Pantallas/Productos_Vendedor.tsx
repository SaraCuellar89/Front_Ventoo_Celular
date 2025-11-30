import React, { useDebugValue } from "react";
import { ScrollView, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Encabezado from "../Componentes/Encabezado";
import Menu from "../Componentes/Menu";
import Info_Producto_Vendedor from "../Componentes/Info_Producto_Vendedor";
import Boton_Registrar from "../Componentes/Boton_Registrar";

const Productos_Vendedor = () => {
    return(
        <SafeAreaView style={{ flex: 1, backgroundColor: '#153B40' }}>
        
            <ScrollView
                style={{ flex: 1, backgroundColor: '#F2B279'}}
                showsVerticalScrollIndicator={true}
                keyboardShouldPersistTaps="handled"
            >

                <Encabezado/>


                <View>
                    <Info_Producto_Vendedor/>
                </View>
                
            </ScrollView>

            <Boton_Registrar/>

            <Menu/>
            
        </SafeAreaView>
    )
}

export default Productos_Vendedor