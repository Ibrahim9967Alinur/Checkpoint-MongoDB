// ======================
//  Import Dependencies
// ======================
const mongoose = require('mongoose');
require('dotenv').config();

// ======================
//  Connect to Database
// ======================
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.error("❌ Connection error:", err));

// ======================
//  Create Schema
// ======================
const personSchema = new mongoose.Schema({
  name: { type: String, required: true }, // Required field
  age: Number,
  favoriteFoods: [String] // Array of strings
});

// ======================
//  Create Model
// ======================
const Person = mongoose.model('Person', personSchema);

// ======================
// 1. Create & Save Record
// ======================
const createAndSavePerson = (done) => {
  const person = new Person({
    name: 'John Doe',
    age: 25,
    favoriteFoods: ['Pizza', 'Pasta']
  });

  person.save((err, data) => {
    if (err) return console.error(err);
    console.log("✅ Person saved:", data);
    done(null, data);
  });
};

// ======================
// 2. Create Many Records
// ======================
const createManyPeople = (arrayOfPeople, done) => {
  Person.create(arrayOfPeople, (err, people) => {
    if (err) return console.error(err);
    console.log("✅ Many people created:", people);
    done(null, people);
  });
};

// ======================
// 3. Find by Name
// ======================
const findPeopleByName = (personName, done) => {
  Person.find({ name: personName }, (err, data) => {
    if (err) return console.error(err);
    console.log("✅ People found:", data);
    done(null, data);
  });
};

// ======================
// 4. Find One by Food
// ======================
const findOneByFood = (food, done) => {
  Person.findOne({ favoriteFoods: food }, (err, data) => {
    if (err) return console.error(err);
    console.log("✅ Person found:", data);
    done(null, data);
  });
};

// ======================
// 5. Find by ID
// ======================
const findPersonById = (personId, done) => {
  Person.findById(personId, (err, data) => {
    if (err) return console.error(err);
    console.log("✅ Person by ID:", data);
    done(null, data);
  });
};

// ======================
// 6. Classic Update (Find → Edit → Save)
// ======================
const findEditThenSave = (personId, done) => {
  const foodToAdd = 'hamburger';

  Person.findById(personId, (err, person) => {
    if (err) return console.error(err);

    person.favoriteFoods.push(foodToAdd);
    person.save((err, updatedPerson) => {
      if (err) return console.error(err);
      console.log("✅ Updated person:", updatedPerson);
      done(null, updatedPerson);
    });
  });
};

// ======================
// 7. findOneAndUpdate
// ======================
const findAndUpdate = (personName, done) => {
  const ageToSet = 20;

  Person.findOneAndUpdate(
    { name: personName },
    { age: ageToSet },
    { new: true }, // Return updated document
    (err, updatedDoc) => {
      if (err) return console.error(err);
      console.log("✅ Person updated:", updatedDoc);
      done(null, updatedDoc);
    }
  );
};

// ======================
// 8. findByIdAndRemove
// ======================
const removeById = (personId, done) => {
  Person.findByIdAndRemove(personId, (err, removedDoc) => {
    if (err) return console.error(err);
    console.log("✅ Person removed:", removedDoc);
    done(null, removedDoc);
  });
};

// ======================
// 9. Delete Many by Name
// ======================
const removeManyPeople = (done) => {
  Person.remove({ name: "Mary" }, (err, result) => {
    if (err) return console.error(err);
    console.log("✅ People removed:", result);
    done(null, result);
  });
};

// ======================
// 10. Chain Query Helpers
// ======================
const queryChain = (done) => {
  Person.find({ favoriteFoods: 'burritos' })
    .sort({ name: 1 })  // Sort by name ASC
    .limit(2)           // Limit to 2 results
    .select('-age')     // Exclude age field
    .exec((err, data) => {
      if (err) return console.error(err);
      console.log("✅ Query result:", data);
      done(null, data);
    });
};



// Test createAndSavePerson
// createAndSavePerson(() => mongoose.connection.close());

// Test createManyPeople
// createManyPeople([
//   { name: 'Alice', age: 22, favoriteFoods: ['Sushi'] },
//   { name: 'Mary', age: 30, favoriteFoods: ['Burritos'] },
//   { name: 'Tom', age: 19, favoriteFoods: ['Steak', 'Burritos'] }
// ], () => mongoose.connection.close());
