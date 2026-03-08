require 'rails_helper'

RSpec.describe Expense, type: :model do
  let(:category) { Category.create!(name: "Food") }

  it "is invalid with a future date" do
    expense = Expense.new(
      description: "Future",
      amount: 100.0,
      date: Date.tomorrow,
      category: category
    )

    expect(expense).not_to be_valid
    expect(expense.errors[:date]).to include("cannot be in the future")
  end
end
