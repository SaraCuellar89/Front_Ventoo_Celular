import React from "react";
import estilos from '../Componentes/css/Estilos_Formularios'
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from "../App";

type navigationProp = NativeStackNavigationProp<RootStackParamList, "Principal">;

const Formu_Registro = () => {

    const navigation = useNavigation<navigationProp>();

    return(
        <View style={estilos.contenedor_formu_inicio_sesion}>

            <Text style={estilos.titulo_formu_inicio_sesion}>Registro</Text>
            
            <View style={estilos.caja_inputs_formu_inicio_sesion}>
                <TextInput placeholder="Escribe una reseña" placeholderTextColor="#153B40" style={estilos.inputs_formu_inicio_sesion}/>

                <TextInput placeholder="Escribe una reseña" placeholderTextColor="#153B40" style={estilos.inputs_formu_inicio_sesion}/>

                <TextInput placeholder="Escribe una reseña" placeholderTextColor="#153B40" style={estilos.inputs_formu_inicio_sesion}/>

                <View style={estilos.caja_rol_registro}>
                    <Picker style={estilos.rol_registro}>
                        <Picker.Item label="Cliente" value="1"/>
                        <Picker.Item label="Vendedor" value="0"/>
                    </Picker>
                </View>

                <TextInput placeholder="Contraseña" placeholderTextColor="#153B40" secureTextEntry={true} style={estilos.inputs_formu_inicio_sesion}/>
            </View>

            <View style={estilos.caja_btns_formu_inicio_sesion}>
                <TouchableOpacity style={estilos.btn_entrar_formu_inicio_sesion}>
                    <Text style={estilos.texto_btn_entrar_formu_inicio_sesion}>Registrarse</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => navigation.navigate('Inicio_Sesion')}>
                    <Text style={estilos.texto_link_formu_inicio_sesion}>Ya tengo una cuenta</Text>
                </TouchableOpacity>
            </View>

        </View>
    )
}

export default Formu_Registro