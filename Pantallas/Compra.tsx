import React from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Encabezado from "../Componentes/Encabezado";
import Menu from "../Componentes/Menu";
import Buscador from "../Componentes/Buscador";
import Filtros from "../Componentes/Filtros";
import estilos from '../Pantallas/css/Estilos_Principal';
import Tarjeta_Producto from "../Componentes/Tarjeta_Producto";

const Compra = () => {
    return(
        <SafeAreaView style={{ flex: 1, backgroundColor: '#153B40' }}>

            <ScrollView
                style={{ flex: 1, backgroundColor: '#F2B279'}}
                showsVerticalScrollIndicator={true}
                keyboardShouldPersistTaps="handled"
            >

                <View>
                    <Encabezado/>

                    <View style={estilos.caja_compra}>
                        <Buscador/>
                        <Filtros/>
                    </View>

                    <View style={estilos.caja_tarjetas_productos_buscar}>
                        <Tarjeta_Producto/>
                        <Tarjeta_Producto/>
                        <Tarjeta_Producto/>
                        <Tarjeta_Producto/>
                        <Tarjeta_Producto/>
                    </View>

                </View>
                
            </ScrollView>

            <Menu/>
           
        </SafeAreaView>
    )
}

export default Compra