class Expense < ApplicationRecord
  belongs_to :category

  validates :description, presence: true
  validates :amount, numericality: { greater_than: 0 }
  validates :date, presence: true
  validate :date_cannot_be_in_the_future

  private

  def date_cannot_be_in_the_future
    return if date.blank?
    return unless date > Date.current

    errors.add(:date, "cannot be in the future")
  end
end
