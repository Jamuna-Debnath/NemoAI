import * as DocumentPicker from 'expo-document-picker';
import { File, UploadType } from 'expo-file-system';
import {
  ExpoSpeechRecognitionModule,
  useSpeechRecognitionEvent,
} from 'expo-speech-recognition';
import * as Notifications from 'expo-notifications';
import React, { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  StatusBar,
  Pressable,
  ScrollView,
  Alert,
} from 'react-native';
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});
export default function App() {
  const [screen, setScreen] = useState('welcome');
  const [selectedStatement, setSelectedStatement] = useState<string | null>(null);
  const [selectedStatementName, setSelectedStatementName] = useState('');
  const [extractedStatementText, setExtractedStatementText] = useState('');
  const [isExtractingStatement, setIsExtractingStatement] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [age, setAge] = useState('');
  const [employment, setEmployment] = useState('');
  const [occupation, setOccupation] = useState('');
  const [monthlyIncome, setMonthlyIncome] = useState('');
  const [incomeSource, setIncomeSource] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [voiceText, setVoiceText] = useState('');
  const [voiceError, setVoiceError] = useState('');
  const [nemoChatInput, setNemoChatInput] = useState('');

  const [nemoChatMessages, setNemoChatMessages] = useState<
    { id: number; text: string; sender: 'user' | 'nemo' }[]
  >([]);
  const [chatLoaded, setChatLoaded] = useState(false);
  useSpeechRecognitionEvent('start', () => {
    setIsListening(true);
  });

  useSpeechRecognitionEvent('end', () => {
    setIsListening(false);
  });

  useSpeechRecognitionEvent('result', (event) => {
    const spokenText = event.results[0]?.transcript || '';
    setVoiceText(spokenText);

    const numbers = spokenText.replace(/,/g, '').match(/\d+/g);

    if (numbers && numbers.length > 0) {
      setMonthlyIncome(numbers.join(''));
    }
  });

  useSpeechRecognitionEvent('error', (event) => {
    setVoiceError(event.message || 'Speech recognition failed.');
    setIsListening(false);
  });
  [{
    "resource": "/C:/Users/jamun/NemoAI/App.tsx",
    "owner": "typescript",
    "code": "2345",
    "severity": 8,
    "message": "Argument of type '() => React.JSX.Element' is not assignable to parameter of type 'EffectCallback'.\n  Type 'Element' is not assignable to type 'void | Destructor'.",
    "source": "ts",
    "startLineNumber": 43,
    "startColumn": 13,
    "endLineNumber": 43,
    "endColumn": 20,
    "modelVersionId": 249,
    "origin": "extHost1"
  }, {
    "resource": "/C:/Users/jamun/NemoAI/App.tsx",
    "owner": "typescript",
    "code": "2451",
    "severity": 8,
    "message": "Cannot redeclare block-scoped variable 'stopListening'.",
    "source": "ts",
    "startLineNumber": 92,
    "startColumn": 11,
    "endLineNumber": 92,
    "endColumn": 24,
    "modelVersionId": 249,
    "origin": "extHost1"
  }, {
    "resource": "/C:/Users/jamun/NemoAI/App.tsx",
    "owner": "typescript",
    "code": "2451",
    "severity": 8,
    "message": "Cannot redeclare block-scoped variable 'stopListening'.",
    "source": "ts",
    "startLineNumber": 96,
    "startColumn": 11,
    "endLineNumber": 96,
    "endColumn": 24,
    "modelVersionId": 249,
    "origin": "extHost1"
  }, {
    "resource": "/C:/Users/jamun/NemoAI/App.tsx",
    "owner": "typescript",
    "code": "2304",
    "severity": 8,
    "message": "Cannot find name 'Voice'.",
    "source": "ts",
    "startLineNumber": 98,
    "startColumn": 15,
    "endLineNumber": 98,
    "endColumn": 20,
    "modelVersionId": 249,
    "origin": "extHost1"
  }, {
    "resource": "/C:/Users/jamun/NemoAI/App.tsx",
    "owner": "typescript",
    "code": "1005",
    "severity": 8,
    "message": "',' expected.",
    "source": "ts",
    "startLineNumber": 2671,
    "startColumn": 1,
    "endLineNumber": 2671,
    "endColumn": 6,
    "modelVersionId": 249,
    "origin": "extHost1"
  }, {
    "resource": "/C:/Users/jamun/NemoAI/App.tsx",
    "owner": "typescript",
    "code": "1005",
    "severity": 8,
    "message": "'}' expected.",
    "source": "ts",
    "startLineNumber": 3153,
    "startColumn": 7,
    "endLineNumber": 3153,
    "endColumn": 7,
    "relatedInformation": [
      {
        "startLineNumber": 20,
        "startColumn": 31,
        "endLineNumber": 20,
        "endColumn": 32,
        "message": "The parser expected to find a '}' to match the '{' token here.",
        "resource": "/C:/Users/jamun/NemoAI/App.tsx"
      }
    ],
    "modelVersionId": 249,
    "origin": "extHost1"
  }]
  const startListening = async () => {
    try {
      setVoiceText('');
      setVoiceError('');

      const permission =
        await ExpoSpeechRecognitionModule.requestPermissionsAsync();

      if (!permission.granted) {
        setVoiceError('Microphone permission was not granted.');
        return;
      }

      ExpoSpeechRecognitionModule.start({
        lang: 'en-IN',
        interimResults: true,
        continuous: false,
      });
    } catch (error) {
      setVoiceError('Unable to start voice recognition.');
      setIsListening(false);
    }
  };
  const stopListening = () => {
    ExpoSpeechRecognitionModule.stop();
  };
  const scheduleNemoReminder = async () => {
    try {
      const permission = await Notifications.requestPermissionsAsync();

      if (!permission.granted) {
        Alert.alert('Permission needed', 'Please allow notifications for NemoAI.');
        return;
      }

      await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Nemo Reminder 🐠',
          body: 'Remember to review your spending today!',
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DAILY,
          hour: 20,
          minute: 0,
        },
      });

      Alert.alert('Reminder set!', 'You will receive a reminder every day at 8:00 PM.');
    } catch (error) {
      Alert.alert('Error', 'Unable to schedule the reminder.');
    }
  };
  useEffect(() => {
    const loadChatMessages = async () => {
      try {
        const savedMessages = await AsyncStorage.getItem('nemoChatMessages');

        if (savedMessages !== null) {
          setNemoChatMessages(JSON.parse(savedMessages));
        }
      } catch (error) {
        console.log('Error loading chat messages:', error);
      }

      setChatLoaded(true);
    };

    loadChatMessages();
  }, []);


  useEffect(() => {
    if (!chatLoaded) {
      return;
    }

    const saveChatMessages = async () => {
      try {
        await AsyncStorage.setItem(
          'nemoChatMessages',
          JSON.stringify(nemoChatMessages)
        );
      } catch (error) {
        console.log('Error saving chat messages:', error);
      }
    };

    saveChatMessages();
  }, [nemoChatMessages, chatLoaded]);
  const [paymentFrequency, setPaymentFrequency] = useState('Monthly');
  const [expenses, setExpenses] = useState({
    housing: '',
    food: '',
    transport: '',
    bills: '',
    shopping: '',
    entertainment: '',
    other: '',
  });
  const [currentSavings, setCurrentSavings] = useState('');
  const [savingsGoal, setSavingsGoal] = useState('');
  const [targetSavings, setTargetSavings] = useState('');
  const [monthlySavings, setMonthlySavings] = useState('');
  const [extraSavingsGoals, setExtraSavingsGoals] = useState<
    {
      id: number;
      title: string;
      target: string;
      saved: string;
    }[]
  >([]);
  const [savingsGoalsLoaded, setSavingsGoalsLoaded] = useState(false);

  const [newGoalName, setNewGoalName] = useState('');
  const [newGoalTarget, setNewGoalTarget] = useState('');
  const [newGoalSaved, setNewGoalSaved] = useState('');
  const [editingGoalId, setEditingGoalId] = useState<number | null>(null);
  const [updatedSavedAmount, setUpdatedSavedAmount] = useState('');
  useEffect(() => {
    const loadSavingsGoals = async () => {
      try {
        const savedGoals = await AsyncStorage.getItem('nemoSavingsGoals');

        if (savedGoals !== null) {
          setExtraSavingsGoals(JSON.parse(savedGoals));
        }
      } catch (error) {
        console.log('Error loading savings goals:', error);
      }

      setSavingsGoalsLoaded(true);
    };

    loadSavingsGoals();
  }, []);
  useEffect(() => {
    if (!savingsGoalsLoaded) {
      return;
    }

    const saveSavingsGoals = async () => {
      try {
        await AsyncStorage.setItem(
          'nemoSavingsGoals',
          JSON.stringify(extraSavingsGoals)
        );
      } catch (error) {
        console.log('Error saving savings goals:', error);
      }
    };

    saveSavingsGoals();
  }, [extraSavingsGoals, savingsGoalsLoaded]);
  const [debtType, setDebtType] = useState('');
  const [totalDebt, setTotalDebt] = useState('');
  const [monthlyEmi, setMonthlyEmi] = useState('');
  const [profileLoaded, setProfileLoaded] = useState(false);
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const savedProfile = await AsyncStorage.getItem(
          'nemoFinancialProfile'
        );

        if (savedProfile !== null) {
          const profile = JSON.parse(savedProfile);

          setName(profile.name ?? '');
          setEmail(profile.email ?? '');
          setAge(profile.age ?? '');
          setEmployment(profile.employment ?? '');
          setOccupation(profile.occupation ?? '');
          setMonthlyIncome(profile.monthlyIncome ?? '');
          setIncomeSource(profile.incomeSource ?? '');
          setExpenses(profile.expenses ?? {
            housing: '',
            food: '',
            transport: '',
            bills: '',
            shopping: '',
            entertainment: '',
            other: '',
          });
          setCurrentSavings(profile.currentSavings ?? '');
          setSavingsGoal(profile.savingsGoal ?? '');
          setTargetSavings(profile.targetSavings ?? '');
          setMonthlySavings(profile.monthlySavings ?? '');
          setDebtType(profile.debtType ?? '');
          setTotalDebt(profile.totalDebt ?? '');
          setMonthlyEmi(profile.monthlyEmi ?? '');
        }
      } catch (error) {
        console.log('Error loading financial profile:', error);
      }

      setProfileLoaded(true);
    };

    loadProfile();
  }, []);
  useEffect(() => {
    if (!profileLoaded) {
      return;
    }

    const saveProfile = async () => {
      try {
        const profile = {
          name,
          email,
          age,
          employment,
          occupation,
          monthlyIncome,
          incomeSource,
          expenses,
          currentSavings,
          savingsGoal,
          targetSavings,
          monthlySavings,
          debtType,
          totalDebt,
          monthlyEmi,
        };

        await AsyncStorage.setItem(
          'nemoFinancialProfile',
          JSON.stringify(profile)
        );
      } catch (error) {
        console.log('Error saving financial profile:', error);
      }
    };

    saveProfile();
  }, [
    profileLoaded,
    name,
    email,
    age,
    employment,
    occupation,
    monthlyIncome,
    incomeSource,
    expenses,
    currentSavings,
    savingsGoal,
    targetSavings,
    monthlySavings,
    debtType,
    totalDebt,
    monthlyEmi,
  ]);
  const [transactions, setTransactions] = useState<
    {
      id: number;
      title: string;
      amount: string;
      type: string;
      category: string;
    }[]
  >([]);
  const [transactionsLoaded, setTransactionsLoaded] = useState(false);
  const [transactionTitle, setTransactionTitle] = useState('');
  const [transactionAmount, setTransactionAmount] = useState('');
  const [transactionType, setTransactionType] = useState('Expense');
  const [transactionCategory, setTransactionCategory] = useState('');
  const [budgets, setBudgets] = useState<
    {
      id: number;
      category: string;
      limit: string;
    }[]
  >([]);
  const [budgetsLoaded, setBudgetsLoaded] = useState(false);

  const [budgetCategory, setBudgetCategory] = useState('');
  const [budgetLimit, setBudgetLimit] = useState('');
  useEffect(() => {
    const loadBudgets = async () => {
      try {
        const savedBudgets = await AsyncStorage.getItem('nemoBudgets');

        if (savedBudgets !== null) {
          setBudgets(JSON.parse(savedBudgets));

        }
      } catch (error) {
        console.log('Error loading budgets:', error);
      }

      setBudgetsLoaded(true);
    };

    loadBudgets();
  }, []);
  useEffect(() => {
    if (!budgetsLoaded) {
      return;
    }

    const saveBudgets = async () => {
      try {
        await AsyncStorage.setItem(
          'nemoBudgets',
          JSON.stringify(budgets)
        );
      } catch (error) {
        console.log('Error saving budgets:', error);
      }
    };

    saveBudgets();
  }, [budgets, budgetsLoaded]);
  useEffect(() => {
    const loadTransactions = async () => {
      try {
        const savedTransactions = await AsyncStorage.getItem('nemoTransactions');

        if (savedTransactions !== null) {
          setTransactions(JSON.parse(savedTransactions));
        }
      } catch (error) {
        console.log('Error loading transactions:', error);
      }

      setTransactionsLoaded(true);
    };

    loadTransactions();
  }, []);
  useEffect(() => {
    if (!transactionsLoaded) {
      return;
    }

    const saveTransactions = async () => {
      try {
        await AsyncStorage.setItem(
          'nemoTransactions',
          JSON.stringify(transactions)
        );
      } catch (error) {
        console.log('Error saving transactions:', error);
      }
    };

    saveTransactions();
  }, [transactions, transactionsLoaded]);

  const handleSignup = () => {
    if (!name.trim() || !email.trim() || !password.trim()) {
      Alert.alert('Missing information', 'Please fill in all fields.');
      return;
    }

    if (!email.includes('@')) {
      Alert.alert('Invalid email', 'Enter a valid email address.');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Weak password', 'Password must contain at least 6 characters.');
      return;
    }

    setScreen('onboarding');
  };

  const handleLogin = () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Missing information', 'Enter your email and password.');
      return;
    }

    Alert.alert(
      'Demo login',
      'Real account authentication will be connected later.'
    );
  };
  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => setScreen('welcome'),
        },
      ]
    );
  };

  const handlePersonalDetails = () => {
    if (!age.trim() || !employment || !occupation.trim()) {
      Alert.alert('Incomplete details', 'Please complete all fields.');
      return;
    }

    if (Number(age) < 18 || Number(age) > 100) {
      Alert.alert('Invalid age', 'Please enter an age between 18 and 100.');
      return;
    }

    setScreen('income');
  };
  const handleIncomeDetails = () => {
    if (!monthlyIncome.trim() || !incomeSource || !paymentFrequency) {
      Alert.alert('Missing information', 'Please complete all income details.');
      return;
    }

    if (Number(monthlyIncome) <= 0) {
      Alert.alert('Invalid amount', 'Please enter a valid income amount.');
      return;
    }

    setScreen('expenses');
  };
  const handleExpenses = () => {
    const values = Object.values(expenses);

    if (values.every((value) => !value.trim())) {
      Alert.alert('Missing information', 'Please enter at least one expense.');
      return;
    }

    if (values.some((value) => value.trim() && (!Number.isFinite(Number(value)) || Number(value) < 0))) {
      Alert.alert('Invalid amount', 'Please enter valid expense amounts.');
      return;
    }

    setScreen('savings');
  };


  const savingsProgress =
    Number(targetSavings) > 0
      ? Math.min((Number(currentSavings) / Number(targetSavings)) * 100, 100)
      : 0;
  const transactionIncome = transactions
    .filter((item) => item.type === 'Income')
    .reduce((total, item) => total + Number(item.amount), 0);

  const transactionExpenses = transactions
    .filter((item) => item.type === 'Expense')
    .reduce((total, item) => total + Number(item.amount), 0);
  const getBudgetSpent = (category: string) =>
    transactions
      .filter(
        (item) =>
          item.type === 'Expense' && item.category === category
      )
      .reduce((total, item) => total + Number(item.amount), 0);
  const finishOnboarding = () => {
    Alert.alert(
      'Welcome to Nemo!',
      'Your financial profile has been created successfully.',
      [
        {
          text: 'Continue',
          onPress: () => setScreen('dashboard'),
        },
      ]
    );
  };
  const handleDebts = () => {
    const amounts = [totalDebt, monthlyEmi];

    if (
      amounts.some(
        (value) =>
          value.trim() &&
          (!Number.isFinite(Number(value)) || Number(value) < 0)
      )
    ) {
      Alert.alert('Invalid amount', 'Please enter valid debt amounts.');
      return;
    }

    if (Number(monthlyEmi) > 0 && !totalDebt.trim()) {
      Alert.alert(
        'Missing information',
        'Please enter your outstanding debt amount.'
      );
      return;
    }

    setScreen('review');
  };
  const handleAddTransaction = () => {
    if (
      !transactionTitle.trim() ||
      !transactionAmount.trim() ||
      !transactionCategory
    ) {
      Alert.alert(
        'Missing information',
        'Please fill in all transaction details.'
      );
      return;
    }

    if (
      !Number.isFinite(Number(transactionAmount)) ||
      Number(transactionAmount) <= 0
    ) {
      Alert.alert('Invalid amount', 'Please enter a valid amount.');
      return;
    }

    const newTransaction = {
      id: Date.now(),
      title: transactionTitle.trim(),
      amount: transactionAmount,
      type: transactionType,
      category: transactionCategory,
    };

    setTransactions((previous) => [newTransaction, ...previous]);

    setTransactionTitle('');
    setTransactionAmount('');
    setTransactionCategory('');

    Alert.alert('Success', 'Your transaction has been added!');
  };
  const handleDeleteTransaction = (id: number) => {
    Alert.alert(
      'Delete transaction',
      'Are you sure you want to delete this transaction?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setTransactions((previous) =>
              previous.filter((item) => item.id !== id)
            );
          },
        },
      ]
    );
  };
  const handleAddBudget = () => {
    if (!budgetCategory || !budgetLimit.trim()) {
      Alert.alert('Missing details', 'Please select a category and enter a budget amount.');
      return;
    }

    const amount = Number(budgetLimit);

    if (!Number.isFinite(amount) || amount <= 0) {
      Alert.alert('Invalid amount', 'Please enter a valid budget amount.');
      return;
    }

    const alreadyExists = budgets.some(
      (item) => item.category === budgetCategory
    );

    if (alreadyExists) {
      Alert.alert('Budget exists', 'A budget for this category already exists.');
      return;
    }

    setBudgets((previous) => [
      ...previous,
      {
        id: Date.now(),
        category: budgetCategory,
        limit: budgetLimit,
      },
    ]);

    setBudgetCategory('');
    setBudgetLimit('');

    Alert.alert('Success', 'Monthly budget added successfully!');
  };
  const handleDeleteBudget = (id: number) => {
    Alert.alert(
      'Delete Budget',
      'Are you sure you want to delete this budget?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setBudgets((previous) =>
              previous.filter((item) => item.id !== id)
            );
          },
        },
      ]
    );
  };
  const handleAddSavingsGoal = () => {
    if (!newGoalName.trim() || !newGoalTarget.trim()) {
      Alert.alert('Missing details', 'Please enter a goal name and target amount.');


    }

    const target = Number(newGoalTarget);
    const saved = Number(newGoalSaved || 0);

    if (!Number.isFinite(target) || target <= 0 || !Number.isFinite(saved) || saved < 0) {
      Alert.alert('Invalid amount', 'Please enter valid savings amounts.');
      return;
    }

    if (saved > target) {
      Alert.alert('Invalid amount', 'Saved amount cannot exceed your target.');
      return;
    }

    setExtraSavingsGoals((previous) => [
      ...previous,
      {
        id: Date.now(),
        title: newGoalName.trim(),
        target: newGoalTarget,
        saved: newGoalSaved || '0',
      },
    ]);

    setNewGoalName('');
    setNewGoalTarget('');
    setNewGoalSaved('');

    Alert.alert('Success', 'Your new savings goal has been created!');
  };
  const handleClearChat = () => {
    Alert.alert(
      'Clear Chat History',
      'Are you sure you want to delete all your conversations?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            try {
              await AsyncStorage.removeItem('nemoChatMessages');
              setNemoChatMessages([]);
            } catch (error) {
              console.log('Error clearing chat:', error);
              Alert.alert('Error', 'Could not clear chat history.');
            }
          },
        },
      ]
    );
  };

  const handlePickStatement = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: 'application/pdf',
        copyToCacheDirectory: true,
      });

      if (!result.canceled) {
        setSelectedStatement(result.assets[0].uri);
        setSelectedStatementName(result.assets[0].name);

        Alert.alert(
          'PDF Selected',
          `File name: ${result.assets[0].name}`
        );
      }
    } catch (error) {
      Alert.alert('Error', 'Unable to select the bank statement.');
    }
  };




  const handleExtractStatement = async () => {
    if (!selectedStatement) {
      Alert.alert('No PDF', 'Please upload a bank statement first.');
      return;
    }

    try {
      setIsExtractingStatement(true);

      const pdfFile = new File(selectedStatement);

      const response = await pdfFile.upload(
        'http://192.168.47.105:3000/extract-statement', {
        uploadType: UploadType.MULTIPART,
        fieldName: 'statement',
      }
      );

      const data = JSON.parse(response.body);

      if (response.status !== 200) {
        throw new Error(data.message || 'Extraction failed.');
      }

      setExtractedStatementText(data.extractedText || '');

      Alert.alert(
        'Extraction Complete',
        `Pages processed: ${data.pages}`
      );

    } catch (error) {
      Alert.alert(
        'Error',
        error instanceof Error ? error.message : 'Unable to extract PDF.'
      );
    } finally {
      setIsExtractingStatement(false);
    }
  };




  const handleSendNemoMessage = () => {
    const message = nemoChatInput.trim();

    if (message === '') {
      return;
    }

    const question = message.toLowerCase();
    let reply = '';

    if (
      question.includes('almost exhausted') ||
      question.includes('overspending') ||
      question.includes('over budget') ||
      question.includes('exceeded budget')
    ) {
      const exceededBudgets = budgets.filter(
        (budget) => getBudgetSpent(budget.category) > Number(budget.limit)
      );

      const almostExhausted = budgets.filter((budget) => {
        const spent = getBudgetSpent(budget.category);
        return (
          spent >= Number(budget.limit) * 0.8 &&
          spent <= Number(budget.limit)
        );
      });

      if (exceededBudgets.length > 0) {
        reply = `You exceeded these budgets: ${exceededBudgets.map((budget) => budget.category).join(', ')}.`;
      } else if (almostExhausted.length > 0) {
        reply = `These budgets are almost exhausted: ${almostExhausted.map((budget) => budget.category).join(', ')}.`;
      } else {
        reply = budgets.length > 0
          ? 'None of your budgets are currently almost exhausted or exceeded.'
          : 'You have not created any budgets yet.';
      }
    } else if (
      question.includes('monthly summary') ||
      question.includes('financial summary') ||
      question.includes('summarise my finances') ||
      question.includes('summarize my finances')
    ) {
      const profileIncome = Number(monthlyIncome || 0);
      const plannedSavings = Number(monthlySavings || 0);
      const emiAmount = Number(monthlyEmi || 0);

      const savingsRate =
        profileIncome > 0
          ? (plannedSavings / profileIncome) * 100
          : 0;

      const highestCategoryText = highestSpendingCategory
        ? `${highestSpendingCategory[0]} (₹${highestSpendingCategory[1].toLocaleString('en-IN')})`
        : 'No recorded expenses';

      reply =
        `Here is your financial summary! 🐠\n\n` +
        `Monthly Income: ₹${profileIncome.toLocaleString('en-IN')}\n` +
        `Total Expenses: ₹${totalOnboardingExpenses.toLocaleString('en-IN')}\n` +
        `Planned Savings: ₹${plannedSavings.toLocaleString('en-IN')}\n` +
        `Monthly EMI: ₹${emiAmount.toLocaleString('en-IN')}\n` +
        `Remaining Balance: ₹${remainingBalance.toLocaleString('en-IN')}\n` +
        `Planned Savings Rate: ${savingsRate.toFixed(1)}%\n` +
        `Highest Spending: ${highestCategoryText}\n\n` +
        (remainingBalance >= 0
          ? 'Your monthly plan is within your available income. Keep tracking your finances!'
          : 'Your planned expenses, savings and EMI exceed your monthly income. Consider adjusting your savings plan.');

    } else if (question.includes('budget')) {
      reply = budgets.length > 0
        ? budgets.map((budget) => {
          const spent = getBudgetSpent(budget.category);
          const remaining = Number(budget.limit) - spent;

          return `${budget.category}:\nBudget: ₹${Number(budget.limit).toLocaleString('en-IN')}\nSpent: ₹${spent.toLocaleString('en-IN')}\nRemaining: ₹${remaining.toLocaleString('en-IN')}.`;
        }).join('\n\n')
        : 'You have not created any budgets yet. Create budgets to help Nemo track your spending. 🐠';

    } else if (
      question.includes('how can i improve my finances') ||
      question.includes('improve my finances') ||
      question.includes('financial advice') ||
      question.includes('improve my financial health') ||
      question.includes('financial recommendations') ||
      question.includes('suggestions for me') ||
      question.includes('personalised advice') ||
      question.includes('personalized advice') ||
      question.includes('what should i do')
    ) {
      const advice = [];
      reply = 'PERSONALISED ADVICE SECTION REACHED';

      const profileIncome = Number(monthlyIncome || 0);
      const plannedSavings = Number(monthlySavings || 0);
      const emiAmount = Number(monthlyEmi || 0);

      const profileMonthlyExpenses = Object.values(expenses).reduce(
        (total, amount) => total + Number(amount || 0),
        0
      );

      const plannedBalance =
        profileIncome - profileMonthlyExpenses - plannedSavings - emiAmount;

      if (profileIncome <= 0) {
        advice.push('Please update your monthly income in your financial profile.');
      } else if (plannedBalance < 0) {
        advice.push(
          `Your planned expenses, savings and EMI exceed your income by ₹${Math.abs(plannedBalance).toLocaleString('en-IN')}. Consider adjusting your savings target or reducing non-essential expenses.`
        );
      } else {
        advice.push(
          `You have ₹${plannedBalance.toLocaleString('en-IN')} remaining after your planned expenses, savings and EMI.`
        );
      }

      const highestProfileExpense = Object.entries(expenses)
        .map(([category, amount]) => [category, Number(amount || 0)] as [string, number])
        .sort((a, b) => b[1] - a[1])[0];

      if (highestProfileExpense && highestProfileExpense[1] > 0) {
        advice.push(
          `Your highest planned expense is ${highestProfileExpense[0]}, at ₹${highestProfileExpense[1].toLocaleString('en-IN')}. Review this category for possible savings.`
        );
      }

      if (highestSpendingCategory) {
        advice.push(
          `Your highest recorded spending is ${highestSpendingCategory[0]}, at ₹${highestSpendingCategory[1].toLocaleString('en-IN')}.`
        );
      } else {
        advice.push('Record your transactions regularly so I can analyse your actual spending.');
      }

      const exceededBudgets = budgets.filter(
        (budget) => getBudgetSpent(budget.category) > Number(budget.limit)
      );

      if (exceededBudgets.length > 0) {
        advice.push(
          `You exceeded your ${exceededBudgets.map((budget) => budget.category).join(', ')} budget. Try reducing spending in these categories.`
        );
      }

      const incompleteGoals = extraSavingsGoals.filter(
        (goal) => Number(goal.saved) < Number(goal.target)
      );

      if (incompleteGoals.length > 0) {
        const goal = incompleteGoals[0];
        const remaining = Number(goal.target) - Number(goal.saved);

        advice.push(
          `Your ${goal.title} goal needs ₹${remaining.toLocaleString('en-IN')} more. Try saving a manageable amount regularly.`
        );
      }

      reply =
        `Here are my personalised recommendations based on your financial profile! 🐠\n\n` +
        advice.map((item, index) => `${index + 1}. ${item}`).join('\n\n');

    } else if (
      question.includes('reduce expenses') ||
      question.includes('spend less') ||
      question.includes('spending too much')
    ) {

    } else if (
      question.includes('reduce expenses') ||
      question.includes('reduce my expenses') ||
      question.includes('how can i reduce') ||
      question.includes('spend less') ||
      question.includes('spending too much') ||
      question.includes('cut expenses')
    ) {
      if (totalExpenses === 0) {
        reply =
          'You have not recorded any expenses yet. Add your expenses so I can analyse your spending and suggest ways to reduce them. 🐠';
      } else if (highestSpendingCategory) {
        reply =
          `Your highest spending category is ${highestSpendingCategory[0]}, with ₹${highestSpendingCategory[1].toLocaleString('en-IN')} spent.\n\n` +
          `Try reviewing unnecessary purchases in ${highestSpendingCategory[0]} and setting a smaller budget for this category.`;
      } else {
        reply = 'Start recording your expenses so I can identify where you can save money.';
      }
      if (totalExpenses === 0) {
        reply = 'You have not recorded any expenses yet. Add your expenses so I can suggest ways to reduce them. 🐠';
      } else if (highestSpendingCategory) {
        reply = `Your highest spending category is ${highestSpendingCategory[0]}, with ₹${highestSpendingCategory[1].toLocaleString('en-IN')} spent. Try reducing unnecessary spending in this category first.`;
      } else {
        reply = 'Start by reviewing your expenses and identifying purchases you can reduce.';
      }

    } else if (
      question.includes('save monthly') ||
      question.includes('how much should i save') ||
      question.includes('how much can i save') ||
      question.includes('savings recommendation')
    ) {
      const profileIncome = Number(monthlyIncome || 0);

      const profileExpenses = Object.values(expenses).reduce(
        (total, amount) => total + Number(amount || 0),
        0
      );

      const emiAmount = Number(monthlyEmi || 0);

      const availableAmount =
        profileIncome - profileExpenses - emiAmount;
      if (profileIncome <= 0) {
        reply = 'Please update your monthly income in your financial profile first.';
      } else if (availableAmount <= 0) {
        reply = 'Your planned expenses and EMI use all your monthly income. Review your expenses before setting a new savings target.';
      } else {
        const suggestedSavings = Math.round(
          Math.min(profileIncome * 0.2, availableAmount)
        );

        reply =
          `Based on your financial profile:\n\n` +
          `Monthly income: ₹${profileIncome.toLocaleString('en-IN')}\n` +
          `Planned expenses: ₹${profileExpenses.toLocaleString('en-IN')}\n` +
          `Monthly EMI: ₹${emiAmount.toLocaleString('en-IN')}\n\n` +
          `You could consider saving around ₹${suggestedSavings.toLocaleString('en-IN')} per month. 🐠`;
      }

    } else if (
      question.includes('reach my savings goal') ||
      question.includes('save faster')
    ) {
      if (extraSavingsGoals.length === 0) {
        reply = 'Create a savings goal first, and I can help you plan how to reach it.';
      } else {
        reply = extraSavingsGoals.map((goal) => {
          const remaining = Number(goal.target) - Number(goal.saved);

          return remaining === 0
            ? `Congratulations! You completed your ${goal.title} goal! 🎉`
            : `For ${goal.title}, you still need ₹${remaining.toLocaleString('en-IN')}. Try setting aside a fixed amount regularly.`;
        }).join('\n');
      }
    } else if (
      question.includes('saving') ||
      question.includes('saved') ||
      question.includes('savings goal')
    ) {
      if (extraSavingsGoals.length === 0) {
        reply = 'You have not created any savings goals yet. Add a goal in My Savings Goals first. 🐠';
      } else {
        const totalSaved = extraSavingsGoals.reduce(
          (total, goal) => total + Number(goal.saved),
          0
        );

        const totalTarget = extraSavingsGoals.reduce(
          (total, goal) => total + Number(goal.target),
          0
        );

        const goalDetails = extraSavingsGoals.map((goal) => {
          const remaining = Number(goal.target) - Number(goal.saved);

          return `${goal.title}: ₹${Number(goal.saved).toLocaleString('en-IN')} saved, ₹${remaining.toLocaleString('en-IN')} remaining.`;
        });

        reply = `You have saved ₹${totalSaved.toLocaleString('en-IN')} out of your total savings target of ₹${totalTarget.toLocaleString('en-IN')}.\n\n${goalDetails.join('\n')}`;
      }
    } else if (
      question.includes('highest spending') ||
      question.includes('spending most') ||
      question.includes('spending the most') ||
      question.includes('which category am i spending')
    ) {
      reply = highestSpendingCategory
        ? `Your highest spending category is ${highestSpendingCategory[0]}, with expenses of ₹${highestSpendingCategory[1].toLocaleString('en-IN')}.`
        : 'You have not recorded any expenses yet.';
    } else {
      const matchingCategory = [
        ...new Set([
          ...budgets.map((budget) => budget.category),
          ...transactions.map((item) => item.category),
        ]),
      ].find((category) => question.includes(category.toLowerCase()));

      if (matchingCategory) {
        const spent = getBudgetSpent(matchingCategory);
        const budget = budgets.find(
          (item) => item.category === matchingCategory
        );

        reply = budget
          ? `You spent ₹${spent.toLocaleString('en-IN')} on ${matchingCategory}. Your remaining budget is ₹${(Number(budget.limit) - spent).toLocaleString('en-IN')}.`
          : `You spent ₹${spent.toLocaleString('en-IN')} on ${matchingCategory}.`;
      } else if (
        question.includes('income') ||
        question.includes('earn')
      ) {
        reply = `Your monthly income is ₹${Number(monthlyIncome).toLocaleString('en-IN')}.`;
      } else if (
        question.includes('expense') ||
        question.includes('spend')
      ) {
        reply = `Your total recorded expenses are ₹${totalExpenses.toLocaleString('en-IN')}.`;
      } else if (
        question.includes('balance') ||
        question.includes('left')
      ) {
        const profileMonthlyExpenses = Object.values(expenses).reduce(
          (total, amount) => total + Number(amount || 0),
          0
        );

        const profileBalance =
          Number(monthlyIncome || 0) -
          totalExpenses -
          Number(monthlySavings || 0) -
          Number(monthlyEmi || 0);
        reply = `Your remaining balance based on your monthly income and recorded expenses is ₹${profileBalance.toLocaleString('en-IN')}.`;
      } else {
        reply = 'I can help you with income, expenses, budgets, savings and spending categories. What would you like to know? 🐠';
      }
    }

    setNemoChatMessages((previous) => [
      ...previous,
      {
        id: Date.now(),
        text: message,
        sender: 'user' as const,
      },
      {
        id: Date.now() + 1,
        text: reply,
        sender: 'nemo' as const,
      },
    ]);

    setNemoChatInput('');
  };

  const handleDeleteSavingsGoal = (id: number) => {
    Alert.alert(
      'Delete Goal',
      'Are you sure you want to delete this savings goal?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setExtraSavingsGoals((previous) =>
              previous.filter((goal) => goal.id !== id)
            );
          },
        },
      ]
    );
  };
  const handleUpdateSavingsGoal = (id: number) => {
    const amount = Number(updatedSavedAmount);

    if (
      updatedSavedAmount.trim() === '' ||
      !Number.isFinite(amount) ||
      amount < 0
    ) {
      Alert.alert('Invalid amount', 'Please enter a valid savings amount.');
      return;
    }

    const selectedGoal = extraSavingsGoals.find(
      (goal) => goal.id === id
    );

    if (!selectedGoal) {
      Alert.alert('Error', 'Savings goal not found.');
      return;
    }

    if (amount > Number(selectedGoal.target)) {
      Alert.alert(
        'Invalid amount',
        'Saved amount cannot exceed your target.'
      );
      return;
    }

    setExtraSavingsGoals((previous) =>
      previous.map((goal) =>
        goal.id === id
          ? { ...goal, saved: String(amount) }
          : goal
      )
    );

    setEditingGoalId(null);
    setUpdatedSavedAmount('');

    Alert.alert('Success', 'Your savings progress has been updated!');
  };
  const handleSavings = () => {
    if (!currentSavings.trim() || !savingsGoal || !targetSavings.trim()) {
      Alert.alert(
        'Missing information',
        'Please enter your current savings, choose a goal, and enter your target amount.'
      );
      return;
    }

    const amounts = [currentSavings, targetSavings, monthlySavings];

    if (
      amounts.some(
        (value) =>
          value.trim() &&
          (!Number.isFinite(Number(value)) || Number(value) < 0)
      )
    ) {
      Alert.alert('Invalid amount', 'Please enter valid savings amounts.');
      return;
    }

    if (Number(targetSavings) <= 0) {
      Alert.alert('Invalid target', 'Your savings goal must be greater than zero.');
      return;
    }

    setScreen('debts');
  };
  const totalIncome = transactions
    .filter((item) => item.type === 'Income')
    .reduce((total, item) => total + Number(item.amount), 0);

  const totalExpenses = transactions
    .filter((item) => item.type === 'Expense')
    .reduce((total, item) => total + Number(item.amount), 0);
  const totalOnboardingExpenses = Object.values(expenses).reduce(
    (total, amount) => total + Number(amount || 0),
    0
  );

  const remainingBalance =
    Number(monthlyIncome || 0) -
    totalOnboardingExpenses -
    Number(monthlySavings || 0) -
    Number(monthlyEmi || 0);
  const today = new Date();

  const daysRemaining =
    new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate()
    - today.getDate() + 1;

  const dailySafeToSpend =
    Math.max(0, remainingBalance) / daysRemaining;
  const categorySpending = transactions
    .filter((item) => item.type === 'Expense')
    .reduce((result, item) => {
      const category = item.category || 'Other';
      result[category] = (result[category] || 0) + Number(item.amount);
      return result;
    }, {} as Record<string, number>);

  const highestSpendingCategory = Object.entries(categorySpending)
    .sort((a, b) => b[1] - a[1])[0];
  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <StatusBar barStyle="dark-content" />

      {screen === 'welcome' && (
        <View style={styles.welcome}>
          <Text style={styles.fish}>🐠</Text>
          <Text style={styles.logo}>Nemo</Text>
          <Text style={styles.tagline}>Your AI Financial Companion</Text>

          <Text style={styles.welcomeDescription}>
            Understand your money.{"\n"}
            Plan your future.{"\n"}
            Grow your savings.
          </Text>

          <Pressable
            style={styles.primaryButton}
            onPress={() => setScreen('signup')}
          >
            <Text style={styles.primaryText}>Get Started →</Text>
          </Pressable>

          <Pressable onPress={() => setScreen('login')}>
            <Text style={styles.switchText}>
              Already have an account? <Text style={styles.link}>Log In</Text>
            </Text>
          </Pressable>
        </View>
      )}

      {(screen === 'signup' || screen === 'login') && (
        <>
          <Pressable
            onPress={() => setScreen('welcome')}
            style={styles.backButton}
          >
            <Text style={styles.backText}>← Back</Text>
          </Pressable>

          <View style={styles.header}>
            <Text style={styles.smallFish}>🐠</Text>
            <Text style={styles.logo}>Nemo</Text>
            <Text style={styles.tagline}>Your AI Financial Companion</Text>
          </View>

          <Text style={styles.heading}>
            {screen === 'signup' ? 'Create Your Account' : 'Welcome Back!'}
          </Text>

          <Text style={styles.description}>
            {screen === 'signup'
              ? "Let's start your financial journey!"
              : 'Log in to continue.'}
          </Text>

          {screen === 'signup' && (
            <>
              <Text style={styles.label}>Full Name</Text>
              <NemoTextInput
                style={styles.input}
                placeholderTextColor="#8795A8"
                placeholder="Enter your full name"
                value={name}
                onChangeText={setName}
              />
            </>
          )}

          <Text style={styles.label}>Email Address</Text>
          <NemoTextInput
            style={styles.input}
            placeholder="Enter your email"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />

          <Text style={styles.label}>Password</Text>
          <NemoTextInput
            style={styles.input}
            placeholder="Enter your password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <Pressable
            style={styles.primaryButton}
            onPress={screen === 'signup' ? handleSignup : handleLogin}
          >
            <Text style={styles.primaryText}>
              {screen === 'signup' ? 'Create Account →' : 'Log In →'}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setScreen(screen === 'signup' ? 'login' : 'signup')}
          >
            <Text style={styles.switchText}>
              {screen === 'signup'
                ? 'Already have an account? Log In'
                : "Don't have an account? Sign Up"}
            </Text>
          </Pressable>
        </>
      )}

      {screen === 'onboarding' && (
        <>
          <View style={styles.progressHeader}>
            <Text style={styles.progressText}>YOUR FINANCIAL PROFILE</Text>
            <Text style={styles.progressText}>STEP 1 OF 6</Text>
          </View>

          <View style={styles.progressBackground}>
            <View style={styles.progressFill} />
          </View>

          <Text style={styles.smallFish}>🐠</Text>
          <Text style={styles.heading}>Let's get to know you!</Text>
          <Text style={styles.description}>
            Tell me a little about yourself so I can help you manage your money.
          </Text>

          <Text style={styles.label}>Full Name</Text>
          <NemoTextInput
            style={styles.input}
            placeholder="Your full name"
            value={name}
            onChangeText={setName}
          />

          <Text style={styles.label}>How old are you?</Text>
          <NemoTextInput
            style={styles.input}
            placeholder="Enter your age"
            keyboardType="number-pad"
            value={age}
            onChangeText={setAge}
          />

          <Text style={styles.label}>What is your employment status?</Text>

          {['Employed', 'Self-employed', 'Student', 'Unemployed', 'Retired'].map(
            (item) => (
              <Pressable
                key={item}
                style={[
                  styles.option,
                  employment === item && styles.selectedOption,
                ]}
                onPress={() => setEmployment(item)}
              >
                <Text
                  style={[
                    styles.optionText,
                    employment === item && styles.selectedOptionText,
                  ]}
                >
                  {item}
                </Text>
                <Text style={styles.radio}>
                  {employment === item ? '●' : '○'}
                </Text>
              </Pressable>
            )
          )}

          <Text style={styles.label}>What is your occupation?</Text>
          <NemoTextInput
            style={styles.input}
            placeholder="e.g. Software Developer"
            value={occupation}
            onChangeText={setOccupation}
          />

          <Pressable
            style={styles.primaryButton}
            onPress={handlePersonalDetails}
          >
            <Text style={styles.primaryText}>Continue →</Text>
          </Pressable>

          <Pressable onPress={() => setScreen('signup')}>
            <Text style={styles.switchText}>← Back to signup</Text>
          </Pressable>
        </>
      )}

      {screen === 'income' && (
        <>
          <View style={styles.progressHeader}>
            <Text style={styles.progressText}>YOUR FINANCIAL PROFILE</Text>
            <Text style={styles.progressText}>STEP 2 OF 6</Text>
          </View>

          <View style={styles.progressBackground}>
            <View style={styles.progressFillStep2} />
          </View>

          <Text style={styles.smallFish}>🐠</Text>
          <Text style={styles.heading}>Let's talk about income!</Text>
          <Text style={styles.description}>
            Tell Nemo how much money you receive and where it comes from.
          </Text>

          <Text style={styles.label}>Monthly Income (₹)</Text>
          <NemoTextInput
            style={styles.input}
            placeholder="e.g. 30000"
            keyboardType="numeric"
            value={monthlyIncome}
            onChangeText={setMonthlyIncome}
          />
          <Pressable
            style={styles.option}
            onPress={isListening ? stopListening : startListening}
          >
            <Text style={styles.optionText}>
              {isListening ? '🎙️ Listening... Tap to stop' : '🎤 Speak your monthly income'}
            </Text>
          </Pressable>

          {voiceText !== '' && (
            <Text style={styles.optionText}>
              You said: {voiceText}
            </Text>
          )}

          {voiceError !== '' && (
            <Text style={{ color: 'red' }}>{voiceError}</Text>
          )}
          <Text style={styles.label}>Where does your income come from?</Text>

          {['Salary', 'Business', 'Freelancing', 'Family Support', 'Other'].map(
            (item) => (
              <Pressable
                key={item}
                style={[
                  styles.option,
                  incomeSource === item && styles.selectedOption,
                ]}
                onPress={() => setIncomeSource(item)}
              >
                <Text
                  style={[
                    styles.optionText,
                    incomeSource === item && styles.selectedOptionText,
                  ]}
                >
                  {item}
                </Text>
                <Text style={styles.radio}>
                  {incomeSource === item ? '●' : '○'}
                </Text>
              </Pressable>
            )
          )}

          <Text style={styles.label}>How often do you receive income?</Text>

          {['Monthly', 'Weekly', 'Daily'].map((item) => (
            <Pressable
              key={item}
              style={[
                styles.option,
                paymentFrequency === item && styles.selectedOption,
              ]}
              onPress={() => setPaymentFrequency(item)}
            >
              <Text
                style={[
                  styles.optionText,
                  paymentFrequency === item && styles.selectedOptionText,
                ]}
              >
                {item}
              </Text>
              <Text style={styles.radio}>
                {paymentFrequency === item ? '●' : '○'}
              </Text>
            </Pressable>
          ))}

          <Pressable
            style={styles.primaryButton}
            onPress={handleIncomeDetails}
          >
            <Text style={styles.primaryText}>Continue →</Text>
          </Pressable>

          <Pressable onPress={() => setScreen('onboarding')}>
            <Text style={styles.switchText}>← Back to personal details</Text>
          </Pressable>
        </>
      )}
      {screen === 'expenses' && (
        <>
          <View style={styles.progressHeader}>
            <Text style={styles.progressText}>YOUR FINANCIAL PROFILE</Text>
            <Text style={styles.progressText}>STEP 3 OF 6</Text>
          </View>

          <View style={styles.progressBackground}>
            <View style={styles.progressFillStep3} />
          </View>

          <Text style={styles.smallFish}>🐠</Text>
          <Text style={styles.heading}>Where does your money go?</Text>
          <Text style={styles.description}>
            Enter your estimated monthly spending in each category.
          </Text>

          {[
            { key: 'housing', label: '🏠 Rent / Housing' },
            { key: 'food', label: '🍔 Food & Groceries' },
            { key: 'transport', label: '🚗 Transportation' },
            { key: 'bills', label: '💡 Electricity & Bills' },
            { key: 'shopping', label: '🛍️ Shopping' },
            { key: 'entertainment', label: '🎮 Entertainment' },
            { key: 'other', label: '📦 Other Expenses' },
          ].map((item) => (
            <View key={item.key}>
              <Text style={styles.label}>{item.label}</Text>
              <NemoTextInput
                style={styles.input}
                placeholder="Enter amount in ₹"
                keyboardType="numeric"
                value={expenses[item.key as keyof typeof expenses]}
                onChangeText={(value) =>
                  setExpenses((previous) => ({
                    ...previous,
                    [item.key]: value,
                  }))
                }
              />


              {voiceError !== '' && (
                <Text style={{ color: 'red' }}>{voiceError}</Text>
              )}
            </View>
          ))}

          <View style={styles.totalBox}>
            <Text style={styles.totalLabel}>Total Monthly Expenses</Text>
            <Text style={styles.totalAmount}>
              ₹{totalOnboardingExpenses.toLocaleString('en-IN')}
            </Text>
          </View>

          <Pressable
            style={styles.primaryButton}
            onPress={handleExpenses}
          >
            <Text style={styles.primaryText}>Continue →</Text>
          </Pressable>

          <Pressable onPress={() => setScreen('income')}>
            <Text style={styles.switchText}>← Back to income details</Text>
          </Pressable>
        </>
      )}
      {screen === 'savings' && (
        <>
          <View style={styles.progressHeader}>
            <Text style={styles.progressText}>YOUR FINANCIAL PROFILE</Text>
            <Text style={styles.progressText}>STEP 4 OF 6</Text>
          </View>

          <View style={styles.progressBackground}>
            <View style={styles.progressFillStep4} />
          </View>

          <Text style={styles.smallFish}>🐠</Text>
          <Text style={styles.heading}>Let's grow your savings!</Text>
          <Text style={styles.description}>
            Tell Nemo about your savings and what you want to achieve.
          </Text>

          <Text style={styles.label}>How much have you saved so far? (₹)</Text>
          <NemoTextInput
            style={styles.input}
            placeholder="e.g. 10000"
            keyboardType="numeric"
            value={currentSavings}
            onChangeText={setCurrentSavings}
          />

          <Text style={styles.label}>What are you saving for?</Text>

          {[
            'Emergency Fund',
            'Education',
            'Buy a Laptop',
            'Travel',
            'Buy a Home',
            'Other',
          ].map((item) => (
            <Pressable
              key={item}
              style={[
                styles.option,
                savingsGoal === item && styles.selectedOption,
              ]}
              onPress={() => setSavingsGoal(item)}
            >
              <Text
                style={[
                  styles.optionText,
                  savingsGoal === item && styles.selectedOptionText,
                ]}
              >
                {item}
              </Text>
              <Text style={styles.radio}>
                {savingsGoal === item ? '●' : '○'}
              </Text>
            </Pressable>
          ))}

          <Text style={styles.label}>What is your savings goal amount? (₹)</Text>
          <NemoTextInput
            style={styles.input}
            placeholder="e.g. 50000"
            keyboardType="numeric"
            value={targetSavings}
            onChangeText={setTargetSavings}
          />

          <Text style={styles.label}>How much can you save every month? (₹)</Text>
          <NemoTextInput
            style={styles.input}
            placeholder="e.g. 5000"
            keyboardType="numeric"
            value={monthlySavings}
            onChangeText={setMonthlySavings}
          />

          <Pressable
            style={styles.primaryButton}
            onPress={handleSavings}
          >
            <Text style={styles.primaryText}>Continue →</Text>
          </Pressable>

          <Pressable onPress={() => setScreen('expenses')}>
            <Text style={styles.switchText}>← Back to monthly expenses</Text>
          </Pressable>
        </>
      )}
      {screen === 'debts' && (
        <>
          <View style={styles.progressHeader}>
            <Text style={styles.progressText}>YOUR FINANCIAL PROFILE</Text>
            <Text style={styles.progressText}>STEP 5 OF 6</Text>
          </View>

          <View style={styles.progressBackground}>
            <View style={styles.progressFillStep5} />
          </View>

          <Text style={styles.smallFish}>🐠</Text>
          <Text style={styles.heading}>Let's understand your debts</Text>
          <Text style={styles.description}>
            Nemo wants to understand your loans and monthly commitments.
            If you don't have any debt, you can skip these fields.
          </Text>

          <Text style={styles.label}>What type of debt do you have?</Text>
          <NemoTextInput
            style={styles.input}
            placeholder="e.g. Education loan, Personal loan"
            value={debtType}
            onChangeText={setDebtType}
          />

          <Text style={styles.label}>Total outstanding debt (₹)</Text>
          <NemoTextInput
            style={styles.input}
            placeholder="e.g. 100000"
            keyboardType="numeric"
            value={totalDebt}
            onChangeText={setTotalDebt}
          />

          <Text style={styles.label}>Monthly EMI payment (₹)</Text>
          <NemoTextInput
            style={styles.input}
            placeholder="e.g. 5000"
            keyboardType="numeric"
            value={monthlyEmi}
            onChangeText={setMonthlyEmi}
          />

          <View style={styles.totalBox}>
            <Text style={styles.totalLabel}>Your monthly EMI</Text>
            <Text style={styles.totalAmount}>
              ₹{(Number(monthlyEmi) || 0).toLocaleString('en-IN')}
            </Text>
          </View>

          <Pressable
            style={styles.primaryButton}
            onPress={handleDebts}
          >
            <Text style={styles.primaryText}>Continue →</Text>
          </Pressable>

          <Pressable onPress={() => setScreen('savings')}>
            <Text style={styles.switchText}>← Back to savings</Text>
          </Pressable>
        </>
      )}
      {screen === 'review' && (
        <>
          <View style={styles.progressHeader}>
            <Text style={styles.progressText}>YOUR FINANCIAL PROFILE</Text>
            <Text style={styles.progressText}>STEP 6 OF 6</Text>
          </View>

          <View style={styles.progressBackground}>
            <View style={styles.progressFillStep6} />
          </View>

          <Text style={styles.smallFish}>🐠</Text>
          <Text style={styles.heading}>Your financial profile</Text>
          <Text style={styles.description}>
            Great job! Here's a summary of the information you shared with Nemo.
          </Text>

          <View style={styles.reviewCard}>
            <Text style={styles.reviewTitle}>Personal Details</Text>
            <Text style={styles.reviewText}>Name: {name}</Text>
            <Text style={styles.reviewText}>Age: {age}</Text>
            <Text style={styles.reviewText}>Employment: {employment}</Text>
            <Text style={styles.reviewText}>Occupation: {occupation}</Text>
          </View>

          <View style={styles.reviewCard}>
            <Text style={styles.reviewTitle}>Income Details</Text>
            <Text style={styles.reviewText}>
              Monthly income: ₹{(Number(monthlyIncome) || 0).toLocaleString('en-IN')}
            </Text>
            <Text style={styles.reviewText}>Income source: {incomeSource}</Text>
            <Text style={styles.reviewText}>Payment frequency: {paymentFrequency}</Text>
          </View>

          <View style={styles.reviewCard}>
            <Text style={styles.reviewTitle}>Monthly Expenses</Text>
            <Text style={styles.reviewText}>
              Housing: ₹{(Number(expenses.housing) || 0).toLocaleString('en-IN')}
            </Text>
            <Text style={styles.reviewText}>
              Food: ₹{(Number(expenses.food) || 0).toLocaleString('en-IN')}
            </Text>
            <Text style={styles.reviewText}>
              Transport: ₹{(Number(expenses.transport) || 0).toLocaleString('en-IN')}
            </Text>
            <Text style={styles.reviewText}>
              Bills: ₹{(Number(expenses.bills) || 0).toLocaleString('en-IN')}
            </Text>
            <Text style={styles.reviewText}>
              Shopping: ₹{(Number(expenses.shopping) || 0).toLocaleString('en-IN')}
            </Text>
            <Text style={styles.reviewText}>
              Entertainment: ₹{(Number(expenses.entertainment) || 0).toLocaleString('en-IN')}
            </Text>
            <Text style={styles.reviewText}>
              Other: ₹{(Number(expenses.other) || 0).toLocaleString('en-IN')}
            </Text>
            <Text style={styles.reviewTotal}>
              Total expenses: ₹{totalOnboardingExpenses.toLocaleString('en-IN')}
            </Text>
          </View>

          <View style={styles.reviewCard}>
            <Text style={styles.reviewTitle}>Savings & Goals</Text>
            <Text style={styles.reviewText}>
              Current savings: ₹{(Number(currentSavings) || 0).toLocaleString('en-IN')}
            </Text>
            <Text style={styles.reviewText}>Goal: {savingsGoal}</Text>
            <Text style={styles.reviewText}>
              Target amount: ₹{(Number(targetSavings) || 0).toLocaleString('en-IN')}
            </Text>
            <Text style={styles.reviewText}>
              Monthly savings: ₹{(Number(monthlySavings) || 0).toLocaleString('en-IN')}
            </Text>
          </View>

          <View style={styles.reviewCard}>
            <Text style={styles.reviewTitle}>Debts & Commitments</Text>
            <Text style={styles.reviewText}>
              Debt type: {debtType || 'No debt entered'}
            </Text>
            <Text style={styles.reviewText}>
              Outstanding debt: ₹{(Number(totalDebt) || 0).toLocaleString('en-IN')}
            </Text>
            <Text style={styles.reviewText}>
              Monthly EMI: ₹{(Number(monthlyEmi) || 0).toLocaleString('en-IN')}
            </Text>
          </View>

          <Pressable
            style={styles.primaryButton}
            onPress={finishOnboarding}
          >
            <Text style={styles.primaryText}>Complete My Profile →</Text>
          </Pressable>

          <Pressable onPress={() => setScreen('debts')}>
            <Text style={styles.switchText}>← Back to debts</Text>
          </Pressable>
        </>
      )}

      {screen === 'dashboard' && (
        <View style={styles.dashboardBackground}>
          <View style={styles.dashboardHeader}>
            <View>
              <Text style={styles.dashboardGreeting}>
                Hello, {name}! 👋
              </Text>
              <Text style={styles.dashboardSubtitle}>
                Welcome back to your financial space.
              </Text>
            </View>
            <Text style={styles.dashboardFish}>🐠</Text>
          </View>

          <View style={[styles.dashboardHero, { padding: 25 }]}>
            <Text style={styles.heroLabel}>YOUR AVAILABLE BALANCE</Text>
            <Text style={styles.heroAmount}>
              ₹{remainingBalance.toLocaleString('en-IN')}
            </Text>
            <Text style={styles.heroDescription}>
              After expenses, EMI and planned savings
            </Text>
            <View style={{
              height: 1,
              backgroundColor: '#526B91',
              marginVertical: 18,
            }} />
            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
              <View>
                <Text style={styles.heroDescription}>Monthly Income</Text>
                <Text style={{ color: '#FFFFFF', fontWeight: 'bold', marginTop: 5 }}>
                  ₹{Number(monthlyIncome).toLocaleString('en-IN')}
                </Text>
              </View>
              <View>
                <Text style={styles.heroDescription}>Monthly Expenses</Text>
                <Text style={{ color: '#FFFFFF', fontWeight: 'bold', marginTop: 5 }}>
                  ₹{totalOnboardingExpenses.toLocaleString('en-IN')}
                </Text>
              </View>
            </View>
          </View>
          <View style={{
  backgroundColor: '#E9F8F2',
  borderRadius: 18,
  padding: 20,
  marginTop: 20,
  marginBottom: 10,
}}>
  <Text style={{ fontSize: 15, color: '#16865D', fontWeight: 'bold' }}>
    🐠 YOUR DAILY SAFE-TO-SPEND
  </Text>

  <Text style={{
    fontSize: 30,
    fontWeight: 'bold',
    color: '#16865D',
    marginTop: 8,
  }}>
    ₹{Math.round(dailySafeToSpend).toLocaleString('en-IN')}
  </Text>

  <Text style={{ fontSize: 13, color: '#526B65', marginTop: 5 }}>
    Suggested daily spending limit based on your remaining monthly balance.
  </Text>
</View>

          <Text style={styles.dashboardSectionTitle}>
            Your Financial Overview
          </Text>

          <View style={styles.metricRow}>
            <View style={[styles.metricCard, { backgroundColor: '#EAF2FF' }]}>
              <Text style={styles.metricIcon}>💰</Text>
              <Text style={styles.metricLabel}>Monthly Income</Text>
              <Text style={styles.metricValue}>
                ₹{Number(monthlyIncome).toLocaleString('en-IN')}
              </Text>
            </View>

            <View style={[styles.metricCard, { backgroundColor: '#FFF2EC' }]}>
              <Text style={styles.metricIcon}>💸</Text>
              <Text style={styles.metricLabel}>Monthly Expenses</Text>
              <Text style={styles.metricValue}>
                ₹{totalOnboardingExpenses.toLocaleString('en-IN')}
              </Text>
            </View>
          </View>

          <View style={styles.metricRow}>
            <View style={[styles.metricCard, { backgroundColor: '#E9F8F2' }]}>
              <Text style={styles.metricIcon}>🏦</Text>
              <Text style={styles.metricLabel}>Current Savings</Text>
              <Text style={styles.metricValue}>
                ₹{Number(currentSavings).toLocaleString('en-IN')}
              </Text>
            </View>

            <View style={[styles.metricCard, { backgroundColor: '#F1EDFF' }]}>
              <Text style={styles.metricIcon}>📋</Text>
              <Text style={styles.metricLabel}>Monthly EMI</Text>
              <Text style={styles.metricValue}>
                ₹{Number(monthlyEmi || 0).toLocaleString('en-IN')}
              </Text>
            </View>
          </View>

          <Text style={styles.dashboardSectionTitle}>
            Your Savings Goal 🎯
          </Text>

          <View style={styles.goalCard}>
            <Text style={styles.goalTitle}>{savingsGoal}</Text>
            <Text style={styles.goalDescription}>
              Every saving brings you closer to your goal.
            </Text>

            <View style={styles.goalAmountRow}>
              <Text style={styles.goalAmount}>
                ₹{Number(currentSavings).toLocaleString('en-IN')}
              </Text>
              <Text style={styles.goalTarget}>
                of ₹{Number(targetSavings).toLocaleString('en-IN')}
              </Text>
            </View>

            <View style={styles.goalProgressBackground}>
              <View
                style={[
                  styles.goalProgressFill,
                  { width: `${Math.min(100, Math.max(0, savingsProgress))}%` },
                ]}
              />
            </View>

            <Text style={styles.goalPercentage}>
              {Math.min(Math.round(savingsProgress), 100)}% completed
            </Text>
          </View>

          <Text style={styles.dashboardSectionTitle}>
            Your Monthly Plan 📊
          </Text>

          <View style={styles.planCard}>
            <Text style={styles.planText}>
              Monthly income: ₹{Number(monthlyIncome).toLocaleString('en-IN')}
            </Text>
            <Text style={styles.planText}>
              Expenses: ₹{totalOnboardingExpenses.toLocaleString('en-IN')}
            </Text>
            <Text style={styles.planText}>
              Planned savings: ₹{Number(monthlySavings || 0).toLocaleString('en-IN')}
            </Text>
            <Text style={styles.planText}>
              EMI: ₹{Number(monthlyEmi || 0).toLocaleString('en-IN')}
            </Text>

            <View style={styles.planDivider} />

            <Text style={styles.planBalance}>
              Remaining: ₹{remainingBalance.toLocaleString('en-IN')}
            </Text>
          </View>

          <Text style={styles.dashboardSectionTitle}>
            Manage Your Money
          </Text>
          <Text style={styles.dashboardSubtitle}>
            Everything you need, in one place.
          </Text>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 15 }}>
            <Pressable
              style={[styles.primaryButton, { width: '48%', padding: 14, marginTop: 0 }]}
              onPress={() => setScreen('transactions')}
            >
              <Text style={{ fontSize: 23, marginBottom: 7 }}>💳</Text>
              <Text style={[styles.primaryText, { fontSize: 13, textAlign: 'center' }]}>
                Transactions
              </Text>
            </Pressable>

            <Pressable
              style={[styles.primaryButton, { width: '48%', padding: 14, marginTop: 0 }]}
              onPress={() => setScreen('budget')}
            >
              <Text style={{ fontSize: 23, marginBottom: 7 }}>📊</Text>
              <Text style={[styles.primaryText, { fontSize: 13, textAlign: 'center' }]}>
                Monthly Budget
              </Text>
            </Pressable>
          </View>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Pressable
              style={[styles.primaryButton, { width: '48%', padding: 14, marginTop: 0 }]}
              onPress={() => setScreen('savingsGoals')}
            >
              <Text style={{ fontSize: 23, marginBottom: 7 }}>🎯</Text>
              <Text style={[styles.primaryText, { fontSize: 13, textAlign: 'center' }]}>
                Savings Goals
              </Text>
            </Pressable>

            <Pressable
              style={[styles.primaryButton, { width: '48%', padding: 14, marginTop: 0 }]}
              onPress={() => setScreen('insights')}
            >
              <Text style={{ fontSize: 23, marginBottom: 7 }}>💡</Text>
              <Text style={[styles.primaryText, { fontSize: 13, textAlign: 'center' }]}>
                Financial Insights
              </Text>
            </Pressable>
          </View>
          <Pressable
            style={[styles.primaryButton, {
              backgroundColor: '#8B5CF6',
              marginTop: 15,
              padding: 18,
            }]}
            onPress={scheduleNemoReminder}
          >
            <Text style={{ fontSize: 23, marginBottom: 5 }}>🔔</Text>
            <Text style={styles.primaryText}>
              Set Daily Reminder
            </Text>
            <Text style={{ color: '#FFFFFF', fontSize: 12, marginTop: 5 }}>
              Get a reminder to review your spending
            </Text>
          </Pressable>
          <Pressable
            style={[styles.primaryButton, {
              backgroundColor: '#16865D',
              marginTop: 15,
              padding: 18,
            }]}
            onPress={handlePickStatement}
          >
            <Text style={{ fontSize: 23, marginBottom: 5 }}>📄</Text>
            <Text style={styles.primaryText}>
              Upload Bank Statement
            </Text>
            <Text style={{ color: '#FFFFFF', fontSize: 12, marginTop: 5 }}>
              Select your bank statement PDF
            </Text>
          </Pressable>
          {selectedStatement && (
            <View style={styles.reviewCard}>
              <Text style={styles.reviewTitle}>
                Selected Bank Statement
              </Text>
              <Text style={styles.reviewText}>
                {selectedStatementName}
              </Text>
            </View>
          )}

          {selectedStatement && (
            <Pressable
              style={[styles.primaryButton, { marginTop: 10 }]}
              onPress={handleExtractStatement}
              disabled={isExtractingStatement}
            >
              <Text style={styles.primaryText}>
                {isExtractingStatement ? 'Extracting...' : 'Extract Transactions'}
              </Text>
            </Pressable>
          )}
          {extractedStatementText !== '' && (
            <View style={styles.reviewCard}>
              <Text style={styles.reviewTitle}>Extracted Statement Text</Text>
              <Text style={styles.reviewText}>
                {extractedStatementText}
              </Text>
            </View>
          )}

          <Pressable
            style={[styles.primaryButton, {
              backgroundColor: '#1768D5',
              marginTop: 5,
              padding: 18,
            }]}
            onPress={() => setScreen('chat')}
          >
            <Text style={{ fontSize: 23, marginBottom: 5 }}>🐠</Text>
            <Text style={styles.primaryText}>
              Chat with Nemo AI
            </Text>
            <Text style={{ color: '#DCEAFF', fontSize: 12, marginTop: 5 }}>
              Your personal financial assistant
            </Text>
          </Pressable>

          <View style={styles.nemoMessage}>
            <Text style={styles.nemoMessageTitle}>
              🐠 A message from Nemo
            </Text>
            <Text style={styles.nemoMessageText}>
              Every small step towards managing your money matters.
              Let's make your financial future brighter together!
            </Text>
          </View>

          <Text style={styles.dashboardFooter}>
            Nemo – Your AI Financial Companion
          </Text>
          <Pressable
            style={[styles.primaryButton, {
              backgroundColor: '#DC3545',
              marginTop: 20,
              padding: 16,
            }]}
            onPress={handleLogout}
          >
            <Text style={styles.primaryText}>🚪 Logout</Text>
          </Pressable>
        </View>
      )
      }

      {
        screen === 'transactions' && (
          <>
            <Text style={styles.smallFish}>🐠</Text>
            <Text style={styles.heading}>Your Transactions</Text>
            <Text style={styles.description}>
              Keep track of the money coming in and going out.
            </Text>

            <Text style={styles.label}>Transaction Type</Text>

            {['Income', 'Expense'].map((item) => (
              <Pressable
                key={item}
                style={[
                  styles.option,
                  transactionType === item && styles.selectedOption,
                ]}
                onPress={() => setTransactionType(item)}
              >
                <Text
                  style={[
                    styles.optionText,
                    transactionType === item && styles.selectedOptionText,
                  ]}
                >
                  {item}
                </Text>
                <Text style={styles.radio}>
                  {transactionType === item ? '●' : '○'}
                </Text>
              </Pressable>
            ))}

            <Text style={styles.label}>Transaction Name</Text>
            <NemoTextInput
              style={styles.input}
              placeholder="e.g. Grocery shopping or Salary"
              value={transactionTitle}
              onChangeText={setTransactionTitle}
            />

            <Text style={styles.label}>Amount (₹)</Text>
            <NemoTextInput
              style={styles.input}
              placeholder="Enter amount"
              keyboardType="numeric"
              value={transactionAmount}
              onChangeText={setTransactionAmount}
            />

            <Text style={styles.label}>Category</Text>

            {(
              transactionType === 'Income'
                ? ['Salary', 'Business', 'Freelancing', 'Other']
                : ['Food', 'Housing', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Other']
            ).map((item) => (
              <Pressable
                key={item}
                style={[
                  styles.option,
                  transactionCategory === item && styles.selectedOption,
                ]}
                onPress={() => setTransactionCategory(item)}
              >
                <Text
                  style={[
                    styles.optionText,
                    transactionCategory === item && styles.selectedOptionText,
                  ]}
                >
                  {item}
                </Text>
                <Text style={styles.radio}>
                  {transactionCategory === item ? '●' : '○'}
                </Text>
              </Pressable>
            ))}

            <Pressable
              style={styles.primaryButton}
              onPress={handleAddTransaction}
            >
              <Text style={styles.primaryText}>＋ Add Transaction</Text>
            </Pressable>

            <View style={styles.reviewCard}>
              <Text style={styles.reviewTitle}>Transaction Summary</Text>

              <Text style={styles.reviewText}>Total Added Income</Text>
              <Text style={{ color: '#16865D', fontSize: 22, fontWeight: 'bold' }}>
                ₹{transactionIncome.toLocaleString('en-IN')}
              </Text>

              <Text style={styles.reviewText}>Total Added Expenses</Text>
              <Text style={{ color: '#D9534F', fontSize: 22, fontWeight: 'bold' }}>
                ₹{transactionExpenses.toLocaleString('en-IN')}
              </Text>
            </View>
            <Text style={styles.heading}>Transaction History</Text>

            {transactions.length === 0 ? (
              <View style={styles.reviewCard}>
                <Text style={styles.reviewText}>
                  No transactions yet. Add your first transaction above!
                </Text>
              </View>
            ) : (
              transactions.map((item) => (
                <View key={item.id} style={styles.reviewCard}>
                  <Text style={styles.reviewTitle}>{item.title}</Text>

                  <Text style={styles.reviewText}>
                    {item.category} · {item.type}
                  </Text>

                  <Text style={styles.reviewTotal}>
                    {item.type === 'Income' ? '+' : '-'}₹
                    {Number(item.amount).toLocaleString('en-IN')}
                  </Text>

                  <Pressable
                    style={styles.deleteButton}
                    onPress={() => handleDeleteTransaction(item.id)}
                  >
                    <Text style={styles.deleteButtonText}>Delete Transaction</Text>
                  </Pressable>
                </View>
              ))
            )}

            <Pressable
              style={styles.primaryButton}
              onPress={() => setScreen('dashboard')}
            >
              <Text style={styles.primaryText}>← Back to Dashboard</Text>
            </Pressable>
          </>
        )
      }
      {
        screen === 'budget' && (
          <>
            <Text style={styles.smallFish}>🐠</Text>
            <Text style={styles.heading}>Monthly Budget</Text>
            <Text style={styles.description}>
              Plan your spending and stay in control.
            </Text>

            <Text style={styles.label}>Select Category</Text>

            {['Food', 'Housing', 'Shopping', 'Transport', 'Entertainment', 'Bills', 'Other'].map(
              (category) => (
                <Pressable
                  key={category}
                  style={[
                    styles.option,
                    budgetCategory === category && styles.selectedOption,
                  ]}
                  onPress={() => setBudgetCategory(category)}
                >
                  <Text
                    style={[
                      styles.optionText,
                      budgetCategory === category && styles.selectedOptionText,
                    ]}
                  >
                    {category}
                  </Text>
                  <Text style={styles.radio}>
                    {budgetCategory === category ? '●' : '○'}
                  </Text>
                </Pressable>
              )
            )}

            <Text style={styles.label}>Monthly Budget Amount (₹)</Text>

            <NemoTextInput
              style={styles.input}
              placeholder="Enter budget amount"
              keyboardType="numeric"
              value={budgetLimit}
              onChangeText={setBudgetLimit}
            />
            <Pressable
              style={styles.primaryButton}
              onPress={handleAddBudget}
            >
              <Text style={styles.primaryText}>＋ Add Budget</Text>
            </Pressable>

            <Text style={styles.heading}>Your Budgets</Text>

            {budgets.length === 0 ? (
              <View style={styles.reviewCard}>
                <Text style={styles.reviewText}>
                  No budgets added yet. Add your first budget!
                </Text>
              </View>
            ) : (
              budgets.map((item) => {
                const spent = getBudgetSpent(item.category);
                const limit = Number(item.limit);
                const remaining = limit - spent;
                const progress = Math.min((spent / limit) * 100, 100);

                return (
                  <View key={item.id} style={styles.reviewCard}>
                    <Text style={styles.reviewTitle}>{item.category}</Text>

                    <Text style={styles.reviewText}>
                      Monthly limit: ₹{limit.toLocaleString('en-IN')}
                    </Text>

                    <Text style={styles.reviewText}>
                      Spent: ₹{spent.toLocaleString('en-IN')}
                    </Text>

                    <Text style={styles.reviewText}>
                      {remaining >= 0
                        ? `Remaining: ₹${remaining.toLocaleString('en-IN')}`
                        : `Over budget: ₹${Math.abs(remaining).toLocaleString('en-IN')}`}
                    </Text>

                    <View
                      style={{
                        height: 9,
                        backgroundColor: '#DCE5F5',
                        borderRadius: 10,
                        marginTop: 12,
                        overflow: 'hidden',
                      }}
                    >
                      <View
                        style={{
                          height: 9,
                          width: `${progress}%`,
                          backgroundColor: spent > limit ? '#D9534F' : '#28B88A',
                          borderRadius: 10,
                        }}
                      />
                    </View>

                    <Text style={styles.reviewText}>
                      {Math.round(progress)}% of budget used
                    </Text>
                    <Pressable
                      style={styles.deleteButton}
                      onPress={() => handleDeleteBudget(item.id)}
                    >
                      <Text style={styles.deleteButtonText}>Delete Budget</Text>
                    </Pressable>
                  </View>
                );
              })
            )}

            <Pressable
              style={styles.primaryButton}
              onPress={() => setScreen('dashboard')}
            >
              <Text style={styles.primaryText}>← Back to Dashboard</Text>
            </Pressable>
          </>
        )
      }
      {
        screen === 'savingsGoals' && (
          <>
            <Text style={styles.smallFish}>🐠</Text>
            <Text style={styles.heading}>My Savings Goals</Text>
            <Text style={styles.description}>
              Create goals and watch your savings grow!
            </Text>

            <Text style={styles.label}>Goal Name</Text>
            <NemoTextInput
              style={styles.input}
              placeholder="e.g. Buy a new laptop"
              value={newGoalName}
              onChangeText={setNewGoalName}
            />

            <Text style={styles.label}>Target Amount (₹)</Text>
            <NemoTextInput
              style={styles.input}
              placeholder="Enter target amount"
              keyboardType="numeric"
              value={newGoalTarget}
              onChangeText={setNewGoalTarget}
            />

            <Text style={styles.label}>Already Saved (₹)</Text>
            <NemoTextInput
              style={styles.input}
              placeholder="Enter saved amount (optional)"
              keyboardType="numeric"
              value={newGoalSaved}
              onChangeText={setNewGoalSaved}
            />

            <Pressable
              style={styles.primaryButton}
              onPress={handleAddSavingsGoal}
            >
              <Text style={styles.primaryText}>＋ Create Savings Goal</Text>
            </Pressable>

            <Text style={styles.heading}>Your Goals</Text>

            {extraSavingsGoals.length === 0 ? (
              <View style={styles.reviewCard}>
                <Text style={styles.reviewText}>
                  No additional savings goals yet.
                </Text>
              </View>
            ) : (
              extraSavingsGoals.map((goal) => {
                const saved = Number(goal.saved);
                const target = Number(goal.target);
                const progress = Math.min((saved / target) * 100, 100);

                return (
                  <View key={goal.id} style={styles.reviewCard}>
                    <Text style={styles.reviewTitle}>{goal.title}</Text>

                    <Text style={styles.reviewText}>
                      Saved: ₹{saved.toLocaleString('en-IN')}
                    </Text>

                    <Text style={styles.reviewText}>
                      Target: ₹{target.toLocaleString('en-IN')}
                    </Text>

                    <View style={styles.goalProgressBackground}>
                      <View
                        style={[
                          styles.goalProgressFill,
                          { width: `${progress}%` },
                        ]}
                      />
                    </View>

                    <Text style={styles.goalPercentage}>
                      {Math.round(progress)}% completed
                    </Text>
                    {editingGoalId === goal.id ? (
                      <>
                        <NemoTextInput
                          style={styles.input}
                          placeholder="Enter updated saved amount"
                          keyboardType="numeric"
                          value={updatedSavedAmount}
                          onChangeText={setUpdatedSavedAmount}
                        />

                        <Pressable
                          style={styles.primaryButton}
                          onPress={() => handleUpdateSavingsGoal(goal.id)}
                        >
                          <Text style={styles.primaryText}>Save Progress</Text>
                        </Pressable>

                        <Pressable
                          style={styles.deleteButton}
                          onPress={() => {
                            setEditingGoalId(null);
                            setUpdatedSavedAmount('');
                          }}
                        >
                          <Text style={styles.deleteButtonText}>Cancel</Text>
                        </Pressable>
                      </>
                    ) : (
                      <Pressable
                        style={styles.primaryButton}
                        onPress={() => {
                          setEditingGoalId(goal.id);
                          setUpdatedSavedAmount(goal.saved);
                        }}
                      >
                        <Text style={styles.primaryText}>Update Savings</Text>
                      </Pressable>
                    )}

                    <Pressable
                      style={styles.deleteButton}
                      onPress={() => handleDeleteSavingsGoal(goal.id)}
                    >
                      <Text style={styles.deleteButtonText}>
                        Delete Goal
                      </Text>
                    </Pressable>
                  </View>
                );
              })
            )}

            <Pressable
              style={styles.primaryButton}
              onPress={() => setScreen('dashboard')}
            >
              <Text style={styles.primaryText}>← Back to Dashboard</Text>
            </Pressable>
          </>
        )
      }
      {
        screen === 'insights' && (
          <>
            <Text style={styles.smallFish}>🐠</Text>
            <Text style={styles.heading}>Financial Insights</Text>
            <Text style={styles.description}>
              Understand your money and track your financial health.
            </Text>

            <View style={styles.reviewCard}>
              <Text style={styles.reviewTitle}>Total Income</Text>
              <Text style={styles.reviewText}>
                ₹{Number(monthlyIncome || 0).toLocaleString('en-IN')}
              </Text>
            </View>

            <View style={styles.reviewCard}>
              <Text style={styles.reviewTitle}>Total Expenses</Text>
              <Text style={styles.reviewText}>
                ₹{totalOnboardingExpenses.toLocaleString('en-IN')}
              </Text>
            </View>

            <View style={styles.reviewCard}>
              <Text style={styles.reviewTitle}>Remaining Balance</Text>
              <Text style={styles.reviewText}>
                ₹{remainingBalance.toLocaleString('en-IN')}
              </Text>
            </View>

            <View style={styles.reviewCard}>
              <Text style={styles.reviewTitle}>
                Highest Spending Category
              </Text>
              <Text style={styles.reviewText}>
                {highestSpendingCategory
                  ? `${highestSpendingCategory[0]} - ₹${highestSpendingCategory[1].toLocaleString('en-IN')}`
                  : 'No expenses recorded yet'}
              </Text>
            </View>

            <Pressable
              style={styles.primaryButton}
              onPress={() => setScreen('dashboard')}
            >
              <Text style={styles.primaryText}>
                ← Back to Dashboard
              </Text>
            </Pressable>
          </>
        )
      }
      {
        screen === 'chat' && (
          <>
            <Text style={styles.smallFish}>🐠</Text>
            <Text style={styles.heading}>Chat with Nemo AI</Text>
            <Text style={styles.description}>
              Your personal financial companion.
            </Text>

            <View style={styles.reviewCard}>
              {nemoChatMessages.length === 0 ? (
                <Text style={styles.reviewText}>
                  Hello! I'm Nemo 🐠. Ask me anything about managing your money!
                </Text>
              ) : (
                nemoChatMessages.map((message) => (
                  <View key={message.id} style={styles.reviewCard}>
                    <Text style={styles.reviewTitle}>
                      {message.sender === 'user' ? 'You' : 'Nemo 🐠'}
                    </Text>
                    <Text style={styles.reviewText}>
                      {message.text}
                    </Text>
                  </View>
                ))
              )}
            </View>
            <Text style={styles.reviewTitle}>Quick Questions</Text>

            <Pressable
              style={styles.primaryButton}
              onPress={() => setNemoChatInput('Check my balance')}
            >
              <Text style={styles.primaryText}>💰 Check my balance</Text>
            </Pressable>

            <Pressable
              style={styles.primaryButton}
              onPress={() => setNemoChatInput('Analyse my expenses')}
            >
              <Text style={styles.primaryText}>📊 Analyse my expenses</Text>
            </Pressable>

            <Pressable
              style={styles.primaryButton}
              onPress={() => setNemoChatInput('Check my budgets')}
            >
              <Text style={styles.primaryText}>🎯 Check my budgets</Text>
            </Pressable>

            <Pressable
              style={styles.primaryButton}
              onPress={() => setNemoChatInput('Review my savings')}
            >
              <Text style={styles.primaryText}>🐠 Review my savings</Text>
            </Pressable>
            <NemoTextInput
              style={styles.input}
              placeholder="Ask Nemo something..."
              value={nemoChatInput}
              onChangeText={setNemoChatInput}
            />

            <Pressable
              style={styles.primaryButton}
              onPress={handleSendNemoMessage}
            >
              <Text style={styles.primaryText}>Send Message ➤</Text>
            </Pressable>
            <Pressable
              style={styles.deleteButton}
              onPress={handleClearChat}
            >
              <Text style={styles.deleteButtonText}>
                Clear Chat History
              </Text>
            </Pressable>

            <Pressable
              style={styles.deleteButton}
              onPress={() => setScreen('dashboard')}
            >
              <Text style={styles.deleteButtonText}>
                ← Back to Dashboard
              </Text>
            </Pressable>
          </>
        )
      }
    </ScrollView >
  );
}
const NemoTextInput = (props: React.ComponentProps<typeof TextInput>) => (
  <TextInput
    {...props}
    placeholderTextColor="#8795A8"
  />
);

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F4F7FF',
    paddingHorizontal: 25,
    paddingTop: 45,
    paddingBottom: 40,
  },
  welcome: {
    flexGrow: 1,
    minHeight: 600,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fish: {
    fontSize: 100,
    marginBottom: 15,
  },
  smallFish: {
    fontSize: 55,
    marginBottom: 10,
  },
  logo: {
    fontSize: 46,
    fontWeight: 'bold',
    color: '#09285A',
  },
  tagline: {
    color: '#52718E',
    fontSize: 14,
    marginTop: 5,
  },
  welcomeDescription: {
    color: '#52718E',
    fontSize: 18,
    textAlign: 'center',
    lineHeight: 32,
    marginTop: 40,
    marginBottom: 35,
  },
  header: {
    alignItems: 'center',
    marginBottom: 35,
  },
  heading: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#102B59',
    marginTop: 12,
  },
  description: {
    color: '#718096',
    fontSize: 14,
    lineHeight: 22,
    marginTop: 10,
    marginBottom: 20,
  },
  backButton: {
    marginBottom: 20,
  },
  backText: {
    color: '#102B59',
    fontSize: 16,
  },
  label: {
    fontSize: 14,
    color: '#203A60',
    fontWeight: '600',
    marginTop: 20,
    marginBottom: 9,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DFE6F3',
    borderRadius: 13,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 15,
    color: '#102B59',
  },
  primaryButton: {
    backgroundColor: '#123B78',
    paddingVertical: 17,
    paddingHorizontal: 20,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
    marginBottom: 20,
    elevation: 5,
    shadowColor: '#09285A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 6,
  },
  primaryText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  switchText: {
    color: '#1768D5',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 18,
  },
  link: {
    color: '#1768D5',
    fontWeight: 'bold',
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  progressText: {
    color: '#52718E',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  progressBackground: {
    height: 7,
    backgroundColor: '#DCE5F5',
    borderRadius: 10,
    marginBottom: 30,
  },
  progressFill: {
    width: '16.66%',
    height: 7,
    backgroundColor: '#1768D5',
    borderRadius: 10,
  },
  progressFillStep2: {
    width: '33.33%',
    height: 7,
    backgroundColor: '#1768D5',
    borderRadius: 10,
  },
  progressFillStep3: {
    width: '50%',
    height: 7,
    backgroundColor: '#1768D5',
    borderRadius: 10,
  },
  progressFillStep4: {
    width: '66.66%',
    height: 7,
    backgroundColor: '#1768D5',
    borderRadius: 10,
  },
  progressFillStep5: {
    width: '83.33%',
    height: 7,
    backgroundColor: '#1768D5',
    borderRadius: 10,
  },
  progressFillStep6: {
    width: '100%',
    height: 7,
    backgroundColor: '#1768D5',
    borderRadius: 10,
  },

  reviewCard: {
    backgroundColor: '#F0F6FF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#DCE9FA',
  },

  reviewTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#17345C',
    marginBottom: 10,
  },

  reviewText: {
    fontSize: 14,
    color: '#52647A',
    marginBottom: 7,
  },

  reviewTotal: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1768D5',
    marginTop: 8,
  },

  totalBox: {
    backgroundColor: '#EAF2FF',
    padding: 20,
    borderRadius: 15,
    marginTop: 25,
  },

  totalLabel: {
    color: '#52718E',
    fontSize: 14,
    fontWeight: '600',
  },

  totalAmount: {
    color: '#09285A',
    fontSize: 27,
    fontWeight: 'bold',
    marginTop: 8,
  },
  option: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DFE6F3',
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  selectedOption: {
    borderColor: '#1768D5',
    backgroundColor: '#EAF2FF',
  },
  optionText: {
    color: '#203A60',
    fontSize: 15,
  },
  selectedOptionText: {
    color: '#1768D5',
    fontWeight: 'bold',
  },
  radio: {
    color: '#1768D5',
    fontSize: 18,
  },
  dashboardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
    marginTop: 10,
  },

  dashboardGreeting: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#09285A',
  },

  dashboardSubtitle: {
    fontSize: 13,
    color: '#718096',
    marginTop: 6,
  },

  dashboardFish: {
    fontSize: 48,
  },

  dashboardHero: {
    backgroundColor: '#09285A',
    padding: 28,
    borderRadius: 22,
    marginBottom: 25,
  },

  heroLabel: {
    color: '#B9D5FF',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  heroAmount: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: 'bold',
    marginTop: 15,
  },

  heroDescription: {
    color: '#D5E4FF',
    fontSize: 12,
    marginTop: 8,
  },

  dashboardSectionTitle: {
    color: '#102B59',
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 15,
    marginTop: 12,
  },

  metricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  metricCard: {
    backgroundColor: '#FFFFFF',
    width: '48%',
    padding: 18,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E3EAF5',
    elevation: 3,
    shadowColor: '#09285A',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 5,
  },

  metricIcon: {
    fontSize: 25,
    marginBottom: 10,
  },

  metricLabel: {
    fontSize: 12,
    color: '#718096',
    marginBottom: 8,
  },

  metricValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#09285A',
  },

  goalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 22,
    borderWidth: 1,
    borderColor: '#E3EAF5',
    marginBottom: 22,
    elevation: 3,
    shadowColor: '#09285A',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 5,
  },

  goalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#09285A',
  },

  goalDescription: {
    fontSize: 12,
    color: '#718096',
    marginTop: 6,
  },

  goalAmountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },

  goalAmount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1768D5',
  },

  goalTarget: {
    fontSize: 13,
    color: '#718096',
    marginLeft: 5,
  },

  goalProgressBackground: {
    height: 9,
    backgroundColor: '#DCE5F5',
    borderRadius: 10,
    marginTop: 15,
    overflow: 'hidden',
  },

  goalProgressFill: {
    height: 9,
    backgroundColor: '#28B88A',
    borderRadius: 10,
  },

  goalPercentage: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#28A77F',
    marginTop: 10,
  },

  planCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 22,
    borderWidth: 1,
    borderColor: '#E3EAF5',
    marginBottom: 22,
    elevation: 3,
    shadowColor: '#09285A',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 5,
  },

  planText: {
    fontSize: 14,
    color: '#52647A',
    marginBottom: 12,
  },

  planDivider: {
    height: 1,
    backgroundColor: '#DFE6F3',
    marginVertical: 10,
  },

  planBalance: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1768D5',
  },

  nemoMessage: {
    backgroundColor: '#EAF2FF',
    borderRadius: 20,
    padding: 22,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#D8E6FF',
    elevation: 2,
    shadowColor: '#09285A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 4,
  },

  nemoMessageText: {
    fontSize: 14,
    color: '#52647A',
    lineHeight: 23,
  },
  deleteButton: {
    backgroundColor: '#FCE8E8',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12,
  },
  deleteButtonText: {
    color: '#C53030',
    fontSize: 14,
    fontWeight: 'bold',
  },
  nemoMessageTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#09285A',
    marginBottom: 10,
  },

  dashboardFooter: {
    textAlign: 'center',
    color: '#718096',
    fontSize: 12,
    marginTop: 15,
    marginBottom: 20,
  },
  dashboardBackground: {
    backgroundColor: '#F3F7FD',
    padding: 4,
    borderRadius: 22,
  },
});
