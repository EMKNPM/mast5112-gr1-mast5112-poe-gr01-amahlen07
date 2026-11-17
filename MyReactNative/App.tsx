import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, SafeAreaView, Alert, Modal } from 'react-native';
import { Picker } from '@react-native-picker/picker';

type MenuCourse = 'Starter' | 'Main' | 'Dessert';

interface MenuItem {
  id: string;
  dishName: string;
  description: string;
  course: MenuCourse;
  price: string;
}

const INITIAL_MENU: MenuItem[] = [
  {
    id: '1',
    dishName: 'Buffalo Wings',
    description: '12-piece flame-grilled chicken wings basted in spicy buffalo sauce.',
    course: 'Starter',
    price: '136.90',
  },
  {
    id: '2',
    dishName: 'Navaho Combo',
    description: 'Pork chops, quarter chicken & wors served with seasoned chips.',
    course: 'Main',
    price: '204.90',
  },
  {
    id: '3',
    dishName: 'Malva Pudding',
    description: 'Moist baked sponge pudding served warm with caramel syrup.',
    course: 'Dessert',
    price: '63.90',
  },
];

export default function App() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>(INITIAL_MENU);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'All' | MenuCourse>('All');

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingDishId, setEditingDishId] = useState<string | null>(null);

  const [dishName, setDishName] = useState('');
  const [description, setDescription] = useState('');
  const [course, setCourse] = useState<MenuCourse>('Starter');
  const [price, setPrice] = useState('');

  const filterOptions: Array<'All' | MenuCourse> = ['All', 'Starter', 'Main', 'Dessert'];

  const totalItems = menuItems.length;

  const averagePrice =
    totalItems > 0
      ? (
          menuItems.reduce((sum, item) => sum + parseFloat(item.price || '0'), 0) / totalItems
        ).toFixed(2)
      : '0.00';

  const countStarter = menuItems.filter((i) => i.course === 'Starter').length;
  const countMain = menuItems.filter((i) => i.course === 'Main').length;
  const countDessert = menuItems.filter((i) => i.course === 'Dessert').length;

  const filteredMenuItems = menuItems.filter((item) => {
    const matchesSearch = item.dishName.toLowerCase().includes(searchQuery.toLowerCase().trim());
    const matchesCourse = selectedFilter === 'All' || item.course === selectedFilter;
    return matchesSearch && matchesCourse;
  });

  const handleClearSearchFilter = () => {
    setSearchQuery('');
    setSelectedFilter('All');
  };

  const openAddModal = () => {
    setEditingDishId(null);
    setDishName('');
    setDescription('');
    setCourse('Starter');
    setPrice('');
    setIsModalVisible(true);
  };

  const openEditModal = (item: MenuItem) => {
    setEditingDishId(item.id);
    setDishName(item.dishName);
    setDescription(item.description);
    setCourse(item.course);
    setPrice(item.price.toString());
    setIsModalVisible(true);
  };

  const closeModal = () => {
    setIsModalVisible(false);
    setEditingDishId(null);
  };

  const handleSaveDish = () => {
    // Validation Checks
    if (!dishName.trim()) {
      Alert.alert('Validation Error', 'Please enter a dish name.');
      return;
    }
    if (!description.trim()) {
      Alert.alert('Validation Error', 'Please enter a dish description.');
      return;
    }
    if (!price.trim()) {
      Alert.alert('Validation Error', 'Please enter a price.');
      return;
    }

    const numericPrice = parseFloat(price.replace(',', '.'));
    if (isNaN(numericPrice) || numericPrice <= 0) {
      Alert.alert('Validation Error', 'Please enter a valid numeric price greater than R0.00 (e.g. 136.90).');
      return;
    }

    const formattedPrice = numericPrice.toFixed(2);

    if (editingDishId) {
      // UPDATE EXISTING DISH
      setMenuItems((prevItems) =>
        prevItems.map((item) =>
          item.id === editingDishId
            ? {
                ...item,
                dishName: dishName.trim(),
                description: description.trim(),
                course,
                price: formattedPrice,
              }
            : item
        )
      );
      Alert.alert('Dish Updated', `"${dishName.trim()}" has been updated successfully.`);
    } else {
      // ADD NEW DISH
      const newDish = {
        id: Date.now().toString(),
        dishName: dishName.trim(),
        description: description.trim(),
        course,
        price: formattedPrice,
      };
      setMenuItems((prevItems) => [...prevItems, newDish]);
      Alert.alert('Dish Added', `"${dishName.trim()}" has been added to the menu!`);
    }

    closeModal();
  };

  const handleDeleteDish = (id: string, title: string) => {
    Alert.alert(
      'Confirm Deletion',
      `Are you sure you want to delete "${title}" from the menu?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setMenuItems((prevItems) => prevItems.filter((item) => item.id !== id));
            Alert.alert('Deleted', `"${title}" was removed from the menu.`);
          },
        },
      ]
    );
  };

  const getCourseBadgeColor = (courseType: string) => {
    switch (courseType) {
      case 'Starter':
        return '#D35400';
      case 'Main':
        return '#A04000';
      case 'Dessert':
        return '#7E5109';
      default:
        return '#5D4037';
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.appTitle}>Chef's Menu Manager</Text>
        <Text style={styles.appSubtitle}>Final Portfolio of Evidence</Text>

        <View style={styles.statsCard}>
          <Text style={styles.statsHeaderTitle}>Menu Overview & Statistics</Text>
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{totalItems}</Text>
              <Text style={styles.statLabel}>Total Dishes</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>R{averagePrice}</Text>
              <Text style={styles.statLabel}>Avg. Price</Text>
            </View>
          </View>

          <View style={styles.breakdownRow}>
            <View style={[styles.breakdownPill, { backgroundColor: '#D35400' }]}>
              <Text style={styles.breakdownText}>Starters: {countStarter}</Text>
            </View>
            <View style={[styles.breakdownPill, { backgroundColor: '#A04000' }]}>
              <Text style={styles.breakdownText}>Mains: {countMain}</Text>
            </View>
            <View style={[styles.breakdownPill, { backgroundColor: '#7E5109' }]}>
              <Text style={styles.breakdownText}>Desserts: {countDessert}</Text>
            </View>
          </View>
        </View>

        <View style={styles.searchSection}>
          <Text style={styles.sectionHeaderTitle}>Search & Filter</Text>

          <TextInput
            style={styles.searchInput}
            placeholder="Search dish by name..."
            placeholderTextColor="#888"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />

          <View style={styles.filterPillsRow}>
            {filterOptions.map((filterOption) => (
              <TouchableOpacity
                key={filterOption}
                style={[
                  styles.filterPill,
                  selectedFilter === filterOption && styles.filterPillActive,
                ]}
                onPress={() => setSelectedFilter(filterOption)}
              >
                <Text
                  style={[
                    styles.filterPillText,
                    selectedFilter === filterOption && styles.filterPillTextActive,
                  ]}
                >
                  {filterOption}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {(searchQuery !== '' || selectedFilter !== 'All') && (
            <TouchableOpacity style={styles.clearFilterButton} onPress={handleClearSearchFilter}>
              <Text style={styles.clearFilterText}>Reset Search & Filters</Text>
            </TouchableOpacity>
          )}
        </View>

        <TouchableOpacity style={styles.addDishButton} onPress={openAddModal} activeOpacity={0.8}>
          <Text style={styles.addDishButtonText}>+ ADD NEW DISH</Text>
        </TouchableOpacity>

        <View style={styles.listHeaderRow}>
          <Text style={styles.sectionHeaderTitle}>Menu Items</Text>
          <Text style={styles.listSubCount}>Showing {filteredMenuItems.length} of {totalItems}</Text>
        </View>

        {filteredMenuItems.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>No Dishes Found</Text>
            <Text style={styles.emptySubtitle}>
              {searchQuery || selectedFilter !== 'All'
                ? 'No menu items match your current search or category filter criteria.'
                : 'Your restaurant menu is empty. Tap "+ ADD NEW DISH" above to create one.'}
            </Text>
          </View>
        ) : (
          filteredMenuItems.map((item) => (
            <View key={item.id} style={styles.dishCard}>
              <View style={styles.dishHeader}>
                <Text style={styles.dishTitle}>{item.dishName}</Text>
                <View
                  style={[
                    styles.courseBadge,
                    { backgroundColor: getCourseBadgeColor(item.course) },
                  ]}
                >
                  <Text style={styles.courseBadgeText}>{item.course}</Text>
                </View>
              </View>

              <Text style={styles.dishDescription}>{item.description}</Text>

              <View style={styles.dishFooter}>
                <Text style={styles.priceTag}>R {item.price}</Text>

                <View style={styles.actionButtonsRow}>
                  <TouchableOpacity
                    style={styles.editButton}
                    onPress={() => openEditModal(item)}
                  >
                    <Text style={styles.editButtonText}>EDIT</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => handleDeleteDish(item.id, item.dishName)}
                  >
                    <Text style={styles.deleteButtonText}>DELETE</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))
        )}
      </ScrollView>

      <Modal visible={isModalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              {editingDishId ? 'Edit Dish Information' : 'Add New Dish'}
            </Text>

            <Text style={styles.label}>Dish Name</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="e.g. Buffalo Wings"
              placeholderTextColor="#888"
              value={dishName}
              onChangeText={setDishName}
            />

            <Text style={styles.label}>Description</Text>
            <TextInput
              style={[styles.modalInput, styles.textArea]}
              placeholder="e.g. Ingredients and preparation details"
              placeholderTextColor="#888"
              multiline={true}
              numberOfLines={3}
              value={description}
              onChangeText={setDescription}
            />

            <Text style={styles.label}>Category / Course</Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={course}
                onValueChange={(val: string) => setCourse(val as MenuCourse)}
                style={styles.picker}
              >
                <Picker.Item label="Starter" value="Starter" />
                <Picker.Item label="Main Course" value="Main" />
                <Picker.Item label="Dessert" value="Dessert" />
              </Picker>
            </View>

            <Text style={styles.label}>Price (R)</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="e.g. 136.90"
              placeholderTextColor="#888"
              keyboardType="numeric"
              value={price}
              onChangeText={setPrice}
            />

            <View style={styles.modalActionsRow}>
              <TouchableOpacity style={styles.cancelModalButton} onPress={closeModal}>
                <Text style={styles.cancelModalText}>CANCEL</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.saveModalButton} onPress={handleSaveDish}>
                <Text style={styles.saveModalText}>
                  {editingDishId ? 'UPDATE DISH' : 'SAVE DISH'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5E6D3', 
  },
  container: {
    padding: 16,
    paddingBottom: 40,
  },
  appTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#3E2723',
    textAlign: 'center',
    marginTop: 8,
  },
  appSubtitle: {
    fontSize: 14,
    color: '#5D4037',
    textAlign: 'center',
    marginBottom: 16,
    fontWeight: '600',
  },
  statsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  statsHeaderTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#3E2723',
    marginBottom: 12,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  statBox: {
    flex: 0.48,
    backgroundColor: '#FAFAFA',
    borderWidth: 1,
    borderColor: '#E0D0C0',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#A04000',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  breakdownPill: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  breakdownText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
  },
  searchSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
  },
  sectionHeaderTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#3E2723',
    marginBottom: 10,
  },
  searchInput: {
    borderWidth: 1,
    borderColor: '#D7CCC8',
    backgroundColor: '#FAFAFA',
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
    color: '#333',
    marginBottom: 12,
  },
  filterPillsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  filterPill: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: '#E0D0C0',
  },
  filterPillActive: {
    backgroundColor: '#A04000',
  },
  filterPillText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#3E2723',
  },
  filterPillTextActive: {
    color: '#FFFFFF',
  },
  clearFilterButton: {
    marginTop: 10,
    alignItems: 'center',
  },
  clearFilterText: {
    fontSize: 12,
    color: '#C0392B',
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
  addDishButton: {
    backgroundColor: '#A04000',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
    elevation: 3,
  },
  addDishButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
    letterSpacing: 1,
  },
  listHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  listSubCount: {
    fontSize: 12,
    color: '#666',
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D7CCC8',
    borderStyle: 'dashed',
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#5D4037',
    marginBottom: 6,
  },
  emptySubtitle: {
    fontSize: 13,
    color: '#795548',
    textAlign: 'center',
  },
  dishCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 3,
  },
  dishHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  dishTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3E2723',
    flex: 1,
  },
  courseBadge: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  courseBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
  },
  dishDescription: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
    marginBottom: 12,
  },
  dishFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F0EAE1',
    paddingTop: 10,
  },
  priceTag: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#27AE60',
  },
  actionButtonsRow: {
    flexDirection: 'row',
  },
  editButton: {
    backgroundColor: '#E67E22',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  editButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  deleteButton: {
    backgroundColor: '#C0392B',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  deleteButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  // Modal Overlay Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 20,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#3E2723',
    marginBottom: 16,
    textAlign: 'center',
  },
  label: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#3E2723',
    marginBottom: 4,
  },
  modalInput: {
    borderWidth: 1,
    borderColor: '#D7CCC8',
    backgroundColor: '#FAFAFA',
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
    color: '#333',
    marginBottom: 12,
  },
  textArea: {
    height: 70,
    textAlignVertical: 'top',
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#D7CCC8',
    backgroundColor: '#FAFAFA',
    borderRadius: 8,
    marginBottom: 12,
    overflow: 'hidden',
  },
  picker: {
    height: 48,
    width: '100%',
  },
  modalActionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  cancelModalButton: {
    flex: 0.45,
    backgroundColor: '#95A5A6',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelModalText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  saveModalButton: {
    flex: 0.48,
    backgroundColor: '#A04000',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveModalText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
});