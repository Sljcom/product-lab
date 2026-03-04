import '../../../shared/services/json_storage_service.dart';
import '../domain/pet.dart';

class PetRepository {
  final JsonStorageService _storage;
  static const String _collection = 'pets';

  PetRepository(this._storage);

  Future<List<Pet>> getAll() async {
    final data = await _storage.readAll(_collection);
    final pets = data.map(Pet.fromJson).toList();
    pets.removeWhere((p) => p.isArchived);
    pets.sort((a, b) => a.name.toLowerCase().compareTo(b.name.toLowerCase()));
    return pets;
  }

  Future<List<Pet>> getArchived() async {
    final data = await _storage.readAll(_collection);
    final pets = data.map(Pet.fromJson).toList();
    pets.retainWhere((p) => p.isArchived);
    pets.sort((a, b) => a.name.toLowerCase().compareTo(b.name.toLowerCase()));
    return pets;
  }

  Future<Pet?> getById(int id) async {
    final data = await _storage.readById(_collection, id);
    if (data == null) return null;
    return Pet.fromJson(data);
  }

  Future<int> add(Pet pet) async {
    return _storage.insert(_collection, pet.toJson());
  }

  Future<void> update(Pet pet) async {
    await _storage.update(_collection, pet.id, pet.toJson());
  }

  Future<void> archive(int id) async {
    final pet = await getById(id);
    if (pet != null) {
      await update(pet.copyWith(isArchived: true));
    }
  }

  Future<void> delete(int id) async {
    await _storage.delete(_collection, id);
  }

  Future<int> count() async {
    final pets = await getAll();
    return pets.length;
  }
}
