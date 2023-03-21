import React, { useCallback, useState } from 'react';
import { GroupCard } from '@components/GroupCard';
import { Header } from '@components/Header';
import { Highlight } from '@components/Highlight';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import {
    Container,
} from './styles';
import { Alert, FlatList } from 'react-native';
import { ListEmpty } from '@components/ListEmpty';
import { Button } from '@components/Button';
import { groupsGetAll } from '@storage/group/groupsGetAll';
import { Loading } from '@components/Loading';

export function Groups(){
    const [groups, setGroups] = useState<string[]>([]);
    const navigation = useNavigation();
    const [isLoading, setIsLoading] = useState(true);

    function handleNewGroup(){
        navigation.navigate('new');
    }

    async function fetchGroups(){
        try{
            setIsLoading(true);
            const data = await groupsGetAll();
            setGroups(data);
        } catch (error) {
            Alert.alert('Erro', 'Não foi possível carregar as turmas.');
        } finally {
            setIsLoading(false);
        }
    }

    function handleOpenGroup(group: string){
        navigation.navigate('players', { group });
    }

    useFocusEffect(useCallback(() => {
        fetchGroups();
    }, []));
    
    return (
        <Container>
            <Header />
            <Highlight 
                title="Turmas"
                subtitle='jogue com sua turma'
            />
            {isLoading ? <Loading /> :
            <FlatList
                data={groups}
                keyExtractor={item => item}
                renderItem={({ item }) => (
                    <GroupCard
                        title={item}
                        onPress={() => handleOpenGroup(item)}
                    />
                )}
                contentContainerStyle={groups.length == 0 && { flex: 1}}
                ListEmptyComponent={() => (
                    <ListEmpty
                        message="Que tal cadastrar a primeira turma?"
                    />
                )}
                showsVerticalScrollIndicator={false}
            />
            }
            <Button 
                title="Cadastrar turma"
                onPress={handleNewGroup}
            />
        </Container>
    );
}